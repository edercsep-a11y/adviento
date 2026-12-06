/* Lector de lecturas completas dentro de la página.
   Texto en vivo del servicio gratuito de Evangelizo.org (feed.evangelizo.org). */
(function(){
  var API = "https://feed.evangelizo.org/v2/reader.php";
  var cache = {};
  function codigo(et){
    et = (et || "").toLowerCase();
    if (et.indexOf("salmo") > -1) return "PS";
    if (et.indexOf("evangelio") > -1) return "GSP";
    if (et.indexOf("2") > -1 || et.indexOf("segunda") > -1) return "SR";
    return "FR";
  }
  function pide(f, type, c){
    var k = f + type + c;
    if (cache[k]) return cache[k];
    var url = API + "?date=" + f.replace(/-/g, "") + "&type=" + type + "&lang=SP&content=" + c;
    cache[k] = fetch(url).then(function(r){ if (!r.ok) throw new Error(r.status); return r.text(); });
    cache[k].catch(function(){ delete cache[k]; });
    return cache[k];
  }
  function limpio(html){
    var t = String(html).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "");
    var d = document.createElement("textarea"); d.innerHTML = t; t = d.value;
    return t.split(/\n\s*\n/).map(function(p){
      p = p.replace(/\r/g, "").trim(); if (!p) return "";
      var e = document.createElement("p");
      p.split("\n").forEach(function(l, i){ if (i) e.appendChild(document.createElement("br")); e.appendChild(document.createTextNode(l.trim())); });
      return e.outerHTML;
    }).join("");
  }
  var css = document.createElement("style");
  css.textContent =
    ".lc-velo{position:fixed;inset:0;z-index:9999;background:rgba(10,8,22,.78);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .2s ease}" +
    ".lc-velo.on{opacity:1}" +
    ".lc-caja{position:relative;width:min(780px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#FBF6EA;color:#1B1530;border-radius:22px;padding:clamp(22px,4vw,52px);box-shadow:0 30px 80px rgba(0,0,0,.45);transform:translateY(12px);transition:transform .25s cubic-bezier(.2,.7,.2,1)}" +
    ".lc-velo.on .lc-caja{transform:none}" +
    ".lc-et{margin:0 0 6px;font:700 15px/1.3 'Atkinson Hyperlegible',system-ui,sans-serif;letter-spacing:.08em;color:#6B4BB0}" +
    ".lc-tit{margin:0 0 22px;font:600 clamp(24px,3vw,36px)/1.15 'Cormorant Garamond',Georgia,serif}" +
    ".lc-txt p{margin:0 0 1em;font:400 clamp(19px,1.7vw,24px)/1.6 'Atkinson Hyperlegible',system-ui,sans-serif}" +
    ".lc-fin{margin:22px 0 0;font:italic 600 clamp(19px,1.7vw,23px)/1.4 'Cormorant Garamond',Georgia,serif;color:#6B4BB0}" +
    ".lc-fuente{margin:26px 0 0;font:400 13px/1.4 system-ui,sans-serif;color:#6a6280}" +
    ".lc-fuente a{color:inherit}" +
    ".lc-x{position:sticky;top:0;float:right;margin:-8px -8px 0 12px;width:48px;height:48px;border-radius:50%;border:0;background:#1B1530;color:#FBF6EA;font-size:26px;line-height:1;cursor:pointer}" +
    ".lc-x:focus-visible{outline:3px solid #E9B44C;outline-offset:3px}" +
    "@media (prefers-reduced-motion:reduce){.lc-velo,.lc-caja{transition:none}}";
  document.head.appendChild(css);

  function abrir(f, et){
    var c = codigo(et), previo = document.activeElement;
    var velo = document.createElement("div"); velo.className = "lc-velo";
    velo.innerHTML = '<div class="lc-caja" role="dialog" aria-modal="true" aria-label="Lectura completa"><button type="button" class="lc-x" aria-label="Cerrar">×</button>' +
      '<p class="lc-et"></p><h2 class="lc-tit">Cargando la lectura…</h2><div class="lc-txt"></div><p class="lc-fin" hidden></p>' +
      '<p class="lc-fuente">Texto: servicio gratuito de <a href="https://evangelizo.org" target="_blank" rel="noopener">Evangelizo.org</a></p></div>';
    document.body.appendChild(velo);
    var ov = document.body.style.overflow; document.body.style.overflow = "hidden";
    requestAnimationFrame(function(){ velo.classList.add("on"); });
    var x = velo.querySelector(".lc-x"); x.focus();
    function cerrar(){ document.removeEventListener("keydown", tecla, true); velo.remove(); document.body.style.overflow = ov; if (previo && previo.focus) previo.focus(); }
    function tecla(e){ if (e.key === "Tab") return; e.stopPropagation(); if (e.key === "Escape") { e.preventDefault(); cerrar(); } }
    document.addEventListener("keydown", tecla, true);
    x.addEventListener("click", cerrar);
    velo.addEventListener("click", function(e){ if (e.target === velo) cerrar(); });
    velo.querySelector(".lc-et").textContent = (et || "Lectura").toUpperCase();
    Promise.all([pide(f, "reading_lt", c).catch(function(){ return ""; }), pide(f, "reading", c)]).then(function(r){
      var tit = String(r[0]).replace(/<[^>]*>/g, "").trim();
      velo.querySelector(".lc-tit").textContent = tit || et;
      var txt = String(r[1]).trim();
      if (!txt) throw new Error("vacío");
      velo.querySelector(".lc-txt").innerHTML = limpio(txt);
      var fin = velo.querySelector(".lc-fin");
      fin.textContent = c === "PS" ? "" : c === "GSP" ? "Palabra del Señor. — Gloria a ti, Señor Jesús." : "Palabra de Dios. — Te alabamos, Señor.";
      fin.hidden = c === "PS";
    }).catch(function(){
      velo.querySelector(".lc-tit").textContent = "No se pudo cargar la lectura";
      velo.querySelector(".lc-txt").innerHTML = "<p>Revisa tu conexión a internet e inténtalo de nuevo, o léela en tu Biblia.</p>";
    });
  }
  window.LectorAdviento = { abrir: abrir };
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-lector-f]");
    if (!b) return;
    e.preventDefault();
    abrir(b.getAttribute("data-lector-f"), b.getAttribute("data-lector-et"));
  });
})();
