/* ENCUENTRO DE ADVIENTO · Divina Data
   Entrada con contraseña → sala de 26 días con candados → proyección en 6 pasos → ventana del día vivido */
(function(){
  "use strict";
  var A = window.ADVIENTO, E = window.ENCUENTRO, DIA = window.DIA, D = A.dias;
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var esc = DIA.esc;
  var params = new URLSearchParams(location.search);
  var URL_PAGINA = A.paginaOficial || "https://www.divinadataoficial.com/#adviento";
  var CLAVE_VIV = "dd-adviento-2026-vividos", SESION = "dd-encuentro-sesion";
  /* la contraseña se pide cada vez que alguien entra al encuentro (vale solo para esta pestaña abierta) */
  function sesionAbierta(){ try { return sessionStorage.getItem(SESION) === "1"; } catch(e){ return false; } }
  function abrirSesion(){ try { sessionStorage.setItem(SESION, "1"); } catch(e){} }
  var reducido = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hoyLima(){
    var p = params.get("hoy");
    if (p && /^\d{4}-\d{2}-\d{2}$/.test(p)) return p;
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch(e){ return new Date().toISOString().slice(0, 10); }
  }
  var HOY = hoyLima();
  function abierto(d){ return !!E.abrirTodo || d.f <= HOY; }
  function leer(k, def){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch(e){ return def; } }
  function guardar(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  var vividos = leer(CLAVE_VIV, {}) || {};

  var COLORES = { morado: "#7A5AC8", rojo: "#C8463F", blanco: "#EDE6D3", rosa: "#D98BA6" };
  function colorDe(d){ return COLORES[d.color] || COLORES.morado; }

  var ICO = {
    pdf: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></svg>',
    candado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    abierto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.8-1.2"/></svg>',
    hecho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',
    llama: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1.5 3.2 5 5.4 5 9.6A5 5 0 0 1 12 17a5 5 0 0 1-5-5.4c0-1.7.8-3.1 1.9-4.1.2 1.6 1 2.6 2 3.1C10.6 7.8 11 4.6 12 2Z"/><rect x="10" y="17.5" width="4" height="4.5" rx="1"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path d="M10 8.5v7l6-3.5-6-3.5Z" fill="currentColor"/></svg>',
    libro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M8 7h7"/></svg>'
  };

  function toast(t){
    var el = $("#toast"); el.textContent = t; el.classList.add("ver");
    clearTimeout(toast._t); toast._t = setTimeout(function(){ el.classList.remove("ver"); }, 3200);
  }
  function mostrar(id){
    ["vEntrada", "vSala", "vTv"].forEach(function(v){ $("#" + v).hidden = v !== id; });
    document.body.style.overflow = id === "vTv" ? "hidden" : "";
    window.scrollTo(0, 0);
  }

  /* ---------- corona (la misma de la página del camino) ---------- */
  function rnd(seed){ return function(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  var nCorona = 0;
  function corona(svg){
    var pre = "c" + (++nCorona) + "-";
    var cx = 320, cy = 360, rx = 236, ry = 74, r = rnd(7);
    var defs = '<defs>' +
      '<radialGradient id="g-halo"><stop offset="0" stop-color="#F7D08F" stop-opacity=".75"/><stop offset=".35" stop-color="#F2B45A" stop-opacity=".28"/><stop offset="1" stop-color="#F2B45A" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="g-llama" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#E0782E"/><stop offset=".45" stop-color="#F2B45A"/><stop offset="1" stop-color="#FFF4D6"/></linearGradient>' +
      '<linearGradient id="g-morada" x1="0" x2="1"><stop offset="0" stop-color="#8A6AD0"/><stop offset=".45" stop-color="#6B4BB0"/><stop offset="1" stop-color="#3C2774"/></linearGradient>' +
      '<linearGradient id="g-rosa" x1="0" x2="1"><stop offset="0" stop-color="#F0B3C8"/><stop offset=".45" stop-color="#D98BA6"/><stop offset="1" stop-color="#9E5673"/></linearGradient>' +
      '<radialGradient id="g-mesa" cx=".5" cy=".5"><stop offset="0" stop-color="#2A2150"/><stop offset="1" stop-color="#140F27" stop-opacity="0"/></radialGradient></defs>';
    function hojas(desde){
      var s = "", tonos = ["#24493A","#2E5B46","#3E7558","#4F8A67","#1D3B2F"];
      for (var i = 0; i < 190; i++){
        var a = r() * Math.PI * 2, frente = Math.sin(a) > 0;
        if ((desde === "atras" && frente) || (desde === "frente" && !frente)) { r(); r(); r(); continue; }
        var j = (r() - .5) * 34, x = cx + (rx + j) * Math.cos(a), y = cy + (ry + j * .35) * Math.sin(a) - r() * 18;
        var ang = (Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180 / Math.PI) + (r() - .5) * 70;
        var c = tonos[Math.floor(r() * tonos.length)];
        s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + (16 + r() * 12).toFixed(1) + '" ry="5.5" transform="rotate(' + ang.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + c + '"/>';
        if (i % 17 === 0) s += '<circle cx="' + (x + 6).toFixed(1) + '" cy="' + (y - 4).toFixed(1) + '" r="5" fill="#9E3B3B"/><circle cx="' + (x + 4.5).toFixed(1) + '" cy="' + (y - 5.5).toFixed(1) + '" r="1.6" fill="#F3ECDD" opacity=".6"/>';
      }
      return s;
    }
    var velas = [ {x:206,y:392,h:150,c:"morada"}, {x:262,y:318,h:136,c:"morada"}, {x:380,y:318,h:136,c:"rosa"}, {x:436,y:392,h:150,c:"morada"} ];
    function vela(v, i){
      var w = 38, top = v.y - v.h, borde = v.c === "rosa" ? "#F3C3D4" : "#9C80DC";
      return '<g class="vela apagada" data-i="' + i + '">' +
        '<circle class="halo" cx="' + v.x + '" cy="' + (top - 26) + '" r="110" fill="url(#g-halo)"/>' +
        '<rect x="' + (v.x - w/2) + '" y="' + top + '" width="' + w + '" height="' + v.h + '" rx="6" fill="url(#g-' + v.c + ')"/>' +
        '<ellipse cx="' + v.x + '" cy="' + top + '" rx="' + (w/2) + '" ry="6" fill="' + borde + '"/>' +
        '<path d="M' + (v.x + 6) + ' ' + top + ' q3 16 -1 30 q-2 8 3 12" stroke="' + borde + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<line x1="' + v.x + '" y1="' + top + '" x2="' + v.x + '" y2="' + (top - 12) + '" stroke="#1B1530" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path class="humo" d="M' + v.x + ' ' + (top - 14) + ' q-8 -14 2 -26 q8 -12 -2 -24" stroke="rgba(243,236,221,.45)" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<g class="llama"><g class="llama-in"><path d="M' + v.x + ' ' + (top - 58) + ' C' + (v.x + 13) + ' ' + (top - 38) + ' ' + (v.x + 15) + ' ' + (top - 20) + ' ' + v.x + ' ' + (top - 10) + ' C' + (v.x - 15) + ' ' + (top - 20) + ' ' + (v.x - 13) + ' ' + (top - 38) + ' ' + v.x + ' ' + (top - 58) + 'Z" fill="url(#g-llama)"/>' +
        '<path d="M' + v.x + ' ' + (top - 34) + ' C' + (v.x + 5) + ' ' + (top - 26) + ' ' + (v.x + 5) + ' ' + (top - 18) + ' ' + v.x + ' ' + (top - 13) + ' C' + (v.x - 5) + ' ' + (top - 18) + ' ' + (v.x - 5) + ' ' + (top - 26) + ' ' + v.x + ' ' + (top - 34) + 'Z" fill="#FFFBEF"/></g></g></g>';
    }
    var html = defs +
      '<ellipse cx="' + cx + '" cy="' + (cy + 18) + '" rx="320" ry="110" fill="url(#g-mesa)"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 10) + '" rx="' + (rx + 20) + '" ry="' + (ry + 14) + '" fill="#0B0818" opacity=".55"/>' +
      '<g>' + hojas("atras") + '</g>' + vela(velas[1], 1) + vela(velas[2], 2) +
      '<g>' + hojas("frente") + '</g>' + vela(velas[0], 0) + vela(velas[3], 3);
    svg.innerHTML = html.replace(/id="g-/g, 'id="' + pre + 'g-').replace(/url\(#g-/g, 'url(#' + pre + 'g-');
    return [].slice.call(svg.querySelectorAll(".vela")).sort(function(a, b){ return a.dataset.i - b.dataset.i; });
  }
  function encender(velas, n){ velas.forEach(function(g, i){ g.classList.toggle("apagada", i >= n); }); }
  function coronaHTML(){ return '<figure class="corona" aria-hidden="true"><svg viewBox="0 0 640 470"></svg></figure>'; }

  /* ---------- 1. Entrada ---------- */
  function sha256(txt){
    var bytes = new TextEncoder().encode(txt);
    return crypto.subtle.digest("SHA-256", bytes).then(function(buf){
      return Array.prototype.map.call(new Uint8Array(buf), function(b){ return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  function iniciarEntrada(){
    mostrar("vEntrada");
    var velas = corona($("#coronaEntrada svg"));
    var sem = HOY < A.inicio ? 1 : DIA.semanaDe(HOY) || 4;
    if (reducido) encender(velas, sem);
    else velas.forEach(function(g, i){ if (i < sem) setTimeout(function(){ g.classList.remove("apagada"); }, 400 + i * 500); });
    var f = $("#fClave"), inp = $("#clave"), err = $("#claveError");
    setTimeout(function(){ inp.focus(); }, 300);
    f.addEventListener("submit", function(ev){
      ev.preventDefault();
      var v = inp.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").toUpperCase();
      if (!v) return;
      if (!window.crypto || !crypto.subtle) { entrar(); return; }
      sha256(v).then(function(h){
        if (h === E.claveHash) { abrirSesion(); entrar(); }
        else {
          err.textContent = "La contraseña no coincide. Revísala y vuelve a intentarlo.";
          f.classList.remove("sacudir"); void f.offsetWidth; f.classList.add("sacudir");
          inp.select();
        }
      });
    });
  }
  function entrar(){ iniciarSala(); }

  /* ---------- 2. Sala ---------- */
  var salaLista = false;
  function iniciarSala(){
    mostrar("vSala");
    limpiarDireccion();
    $("#avisoRevision").hidden = !E.abrirTodo;
    pintarSala();
    salaLista = true;
  }
  var ROM = ["I","II","III","IV","V","VI"];
  var DS = ["dom","lun","mar","mié","jue","vie","sáb"];
  var ORD = ["Primera","Segunda","Tercera","Cuarta"];
  function diaSemana(iso){ var a = iso.split("-").map(Number); return DS[new Date(Date.UTC(a[0], a[1]-1, a[2], 12)).getUTCDay()]; }
  function estadoFila(d){
    if (vividos[d.f]) return { cls: "vivido", html: ICO.hecho + "Vivido", lbl: "Vivido" };
    if (!abierto(d)) return { cls: "cerrado", html: ICO.candado, lbl: "Cerrado hasta el " + DIA.fechaLarga(d.f) };
    if (d.f === HOY) return { cls: "hoy", html: "Hoy", lbl: "Hoy" };
    if (d.f > HOY) return { cls: "", html: ICO.abierto, lbl: "Abierto para revisión" };
    return { cls: "", html: "", lbl: "Abierto" };
  }
  var velasSala = null;
  function siguientePorVivir(){
    for (var k = 0; k < D.length; k++) if (abierto(D[k]) && !vividos[D[k].f]) return k;
    return -1;
  }
  function pintarPanel(){
    var n = D.filter(function(d){ return vividos[d.f]; }).length;
    $("#nVividos").textContent = n;
    $("#velitas").innerHTML = D.map(function(d, k){
      var c = (vividos[d.f] ? "viv" : "") + (d.f === HOY ? " hoy" : "") + (k > 0 && DIA.semanaDe(d.f) !== DIA.semanaDe(D[k - 1].f) ? " semana" : "");
      return '<li class="' + c.trim() + '"></li>';
    }).join("");
    if (!velasSala) velasSala = corona($("#coronaSala svg"));
    var sem = HOY < A.inicio ? 0 : (DIA.semanaDe(HOY) || 4);
    if (reducido) encender(velasSala, sem);
    else { encender(velasSala, 0); velasSala.forEach(function(g, k){ if (k < sem) setTimeout(function(){ g.classList.remove("apagada"); }, 300 + k * 420); }); }
    var iHoy = D.findIndex(function(d){ return d.f === HOY; });
    var sig = siguientePorVivir();
    var i = iHoy >= 0 && !vividos[D[iHoy].f] ? iHoy : (sig >= 0 ? sig : (iHoy >= 0 ? iHoy : (HOY < A.inicio ? 0 : D.length - 1))), d = D[i];
    var que = d.f === HOY ? "Esta noche, a las 10:00 p. m." : (HOY < A.inicio ? "Empezamos el domingo 29 de noviembre" : (n ? "Continúa tu camino" : "Empieza tu camino"));
    var puede = abierto(d);
    $("#destacado").innerHTML = '<div class="en-info"><p class="rubrica">' + que + '</p><h2>Día ' + (i + 1) + ': ' + esc(d.titulo) + '</h2><p class="cel">' + esc(DIA.mayus(DIA.fechaLarga(d.f))) + ', ' + esc(d.cel) + '</p>' +
      '<div class="acciones">' + (puede ? '<button class="btn vela" type="button" id="bEmpezar">' + (n && d.f !== HOY ? 'Continuar en el día ' + (i + 1) : 'Empezar el encuentro') + '</button>' : '<span class="btn linea" aria-disabled="true">Se abre a las 12:00 a. m.</span>') +
      (puede ? '<a class="btn linea" href="' + invitaWa(DIA.datos(i)) + '" target="_blank" rel="noopener">Compartir</a>' : '') +
      '<a class="btn linea" href="' + esc(A.grupo) + '" target="_blank" rel="noopener">Grupo de WhatsApp</a></div>' +
      '<p class="nota-juntos">' + esc((window.ENCENDIDO || {}).juntos || "") + '</p></div>' +
      (puede ? materiales(i) : '');
    var be = $("#bEmpezar"); if (be) be.addEventListener("click", function(){ abrirDia(i, 0); });
  }
  /* materiales del día para descargar */
  function materiales(i){
    var n = (i < 9 ? "0" : "") + (i + 1), d = D[i];
    var L = [["adviento-2026-dia-" + n, "Oración y profundización", "Jóvenes y adultos", "Oracion-y-profundizacion"]];
    if ((window.GUIAS_OK || []).indexOf(d.f) >= 0) {
      L.push(["guia-docente-dia-" + n, "Guía para quien guía", "Docentes, padres y grupos", "Guia-para-quien-guia"]);
      L.push(["fichas-estudiante-dia-" + n, "Fichas del estudiante", "Inicial a 5.º de Secundaria", "Fichas-del-estudiante"]);
    }
    return '<div class="materiales"><p class="mat-tit">' + ICO.pdf + 'Materiales del día ' + (i + 1) + ' para descargar</p><div class="mat-btns">' +
      L.map(function(m){ return '<a class="btn baja" href="/adviento/pdf/' + m[0] + '.pdf" download="Adviento-2026-Dia-' + n + '-' + m[3] + '.pdf"><b>' + m[1] + '</b><small>' + m[2] + ' · PDF</small></a>'; }).join("") +
      '</div></div>';
  }
  function detalleDia(i){
    var x = DIA.datos(i), d = D[i], ok = abierto(d);
    var lects = d.lects.map(function(l){ return '<li>' + esc(l[0]) + ': ' + esc(l[1]) + '</li>'; }).join("");
    return '<div class="detalle-in">' +
      '<div><h4>La Palabra de hoy</h4><ul>' + lects + '</ul></div>' +
      (x.lectura ? '<div><h4>Lectura de los Padres</h4><p class="tema">' + esc(x.lectura.tema) + '</p><p>' + esc(x.lectura.enc) + '</p></div>' : '') +
      (x.santo ? '<div><h4>Palabra de los santos</h4><p>' + esc(x.santo.a) + '</p></div>' : '') +
      '<div><h4>Propósito</h4><p>' + esc(d.vivir) + '</p></div>' +
      '<div class="acciones">' + (ok
        ? '<button class="btn vela" type="button" data-empezar="' + i + '">' + (vividos[d.f] ? 'Volver a vivir este día' : 'Empezar este día') + '</button><a class="btn linea" href="' + invitaWa(x) + '" target="_blank" rel="noopener">Compartir</a>' + '</div>' + materiales(i) + '<div hidden>'
        : '<span class="btn linea" aria-disabled="true">' + ICO.candado.replace('<svg', '<svg width="18" height="18"') + 'Se abre el ' + esc(DIA.fechaLarga(d.f)) + ' a las 12:00 a. m.</span>') +
      '</div></div>';
  }
  function pintarSala(){
    var cont = $("#semanas"); cont.innerHTML = "";
    A.semanas.forEach(function(s, k){
      var items = D.map(function(d, i){ return { d: d, i: i }; }).filter(function(o){ return DIA.semanaDe(o.d.f) === s.n; });
      var sec = document.createElement("section"); sec.className = "semana";
      sec.innerHTML = '<h2><span class="num">' + ROM[k] + '</span>' + ORD[k] + ' semana: ' + esc(s.nombre) + '</h2><p>' + esc(s.texto) + '</p><ol class="ordo"></ol>';
      var ol = sec.querySelector("ol");
      items.forEach(function(o){
        var d = o.d, st = estadoFila(d), dd = +d.f.slice(8, 10), idDet = "det-" + d.f;
        var li = document.createElement("li");
        li.innerHTML = '<button type="button" class="fila ' + st.cls + '" aria-expanded="false" aria-controls="' + idDet + '" style="--color-dia:' + colorDe(d) + '">' +
          '<span class="f-fecha" aria-hidden="true"><b>' + dd + '</b><small>' + diaSemana(d.f) + '</small></span>' +
          '<span class="f-txt"><span class="f-cel">' + esc(d.cel) + '</span><span class="f-tit">Día ' + (o.i + 1) + ': ' + esc(d.titulo) + '</span></span>' +
          '<span class="f-estado" aria-hidden="true">' + st.html + '</span>' +
          '<svg class="giro" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
          '<div class="detalle" id="' + idDet + '"><div></div></div>';
        var b = li.querySelector(".fila"), det = li.querySelector(".detalle > div");
        b.setAttribute("aria-label", "Día " + (o.i + 1) + ", " + DIA.fechaLarga(d.f) + ": " + d.titulo + ". " + st.lbl + ". Ver detalles");
        b.addEventListener("click", function(){
          var abrir = !li.classList.contains("abierta");
          [].forEach.call(document.querySelectorAll(".ordo li.abierta"), function(x){ x.classList.remove("abierta"); x.querySelector(".fila").setAttribute("aria-expanded", "false"); });
          if (abrir) {
            if (!det.innerHTML) {
              det.innerHTML = detalleDia(o.i);
              var be = det.querySelector("[data-empezar]");
              if (be) be.addEventListener("click", function(){ abrirDia(o.i, 0); });
            }
            li.classList.add("abierta"); b.setAttribute("aria-expanded", "true");
          }
        });
        ol.appendChild(li);
      });
      cont.appendChild(sec);
    });
    pintarPanel();
  }

  /* ---------- 3. Proyección ---------- */
  var PASOS = ["Preparamos el corazón", "Escuchamos la Palabra", "Acogemos el Evangelio", "Meditamos", "Oramos", "Vivimos"];
  var PASOS_TXT = [
    "Encendemos la vela de la corona, hacemos la señal de la cruz y pedimos: «Ven, Señor Jesús».",
    "La Palabra que Dios nos dirige hoy, con una explicación sencilla de cada lectura.",
    "El Evangelio del día, su video, la liturgia y la voz de los Padres de la Iglesia.",
    "Una reflexión, una palabra de los santos, dos preguntas y un minuto de silencio.",
    "La oración de los fieles, respondiendo «Ven, Señor Jesús», y el Padrenuestro.",
    "La oración final y un propósito concreto para vivir hoy."
  ];
  var X = null, escenas = [], pos = 0, idx = -1, velasTv = null;

  function idVideo(url){
    if (!url) return "";
    var m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(url) ? url : "");
  }
  function rub(t, extra){ return '<p class="rubrica e-rub"' + (extra || '') + '>' + t + '</p>'; }
  function enFrase(n){ return String(n || "").replace(/^San /, "san ").replace(/^Santa /, "santa ").replace(/^Santo /, "santo "); }
  function autor(nombre, fuente){ return '<p class="e-autor">' + esc(nombre) + '<cite>' + esc(fuente) + '</cite></p>'; }
  var VELA_TXT = { 1: "la primera vela, morada", 2: "la segunda vela, morada", 3: "la vela rosa de la alegría", 4: "la cuarta vela" };

  function construir(x){
    var L = [];
    function add(paso, lbl, html, extra){ L.push(Object.assign({ paso: paso, lbl: lbl, html: html }, extra || {})); }
    function tarjetaPaso(p){
      add(p, PASOS_TXT[p].split(",")[0].replace(/\.$/, ""), '<div class="paso"><span class="paso-num" aria-hidden="true">' + ROM[p] + '</span>' +
        '<div><p class="rubrica e-rub">Paso ' + (p + 1) + ' de 6</p><h2 class="e-titulo">' + PASOS[p] + '</h2><p class="e-texto">' + PASOS_TXT[p] + '</p></div></div>', { tipo: "paso" });
    }
    // portada
    add(-1, "Portada", '<div class="portada"><div>' +
      rub(esc(DIA.mayus(x.fecha)) + ' de 2026') +
      '<h1 class="e-titulo">' + esc(x.titulo) + '</h1>' +
      '<p class="cel">' + esc(x.cel) + '</p>' +
      '<p class="datos"><i aria-hidden="true"></i>Color litúrgico ' + esc(x.colorNombre.toLowerCase()) + '. ' + ORD[x.semana - 1] + ' semana: ' + esc(x.semanaNombre) + '.</p>' +
      materiales(x.i != null ? x.i : D.findIndex(function(o){ return o.f === x.f; })) +
      '<div class="acciones-portada"><a class="btn linea" href="' + invitaWa(x) + '" target="_blank" rel="noopener">' + ICO.wa + 'Compartir</a></div>' +
      '<p class="e-nota">' + esc((window.ENCENDIDO || {}).juntos || "") + '</p>' +
      '<p class="teclas">Quien guía avanza con <kbd>→</kbd> o <kbd>Espacio</kbd>, vuelve con <kbd>←</kbd> y pone pantalla completa con <kbd>F</kbd>.</p>' +
      '</div>' + coronaHTML() + '</div>', { tipo: "portada", previa: !!x.enc });

    var C = window.ENCENDIDO || {};
    // Día 1: bienvenida y sentido de la corona
    if (x.n === 1 && C.bienvenida) {
      add(-1, "Bienvenidos", '<div class="centro">' + rub('Domingo 29 de noviembre, primer día') +
        '<p class="e-titulo">' + esc(C.bienvenida.titulo) + '</p><p class="e-texto">' + esc(C.bienvenida.texto) + '</p>' +
        '<p class="e-texto" style="margin-top:.8em"><em>' + esc(C.bienvenida.nota) + '</em></p></div>');
      add(-1, "La corona de Adviento", '<div class="dos"><div>' + rub(esc(C.corona.titulo)) +
        C.corona.puntos.map(function(p){ return '<p class="e-texto" style="margin:.5em 0">' + esc(p) + '</p>'; }).join("") +
        '</div>' + coronaHTML() + '</div>', { previa: true });
    }

    // I. Preparamos el corazón
    tarjetaPaso(0);
    if (x.enc) {
      // Domingo: rito de encendido de la vela antes de la meditación
      add(0, "Domingo: encendemos la vela", '<div class="dos"><div>' + rub('Domingo de Adviento') +
        '<p class="e-titulo">Encendemos ' + esc(x.enc.vela) + '</p>' +
        '<p class="e-texto">' + esc(C.intro) + '</p></div>' + coronaHTML() + '</div>', { previa: true });
      add(0, "Señal de la cruz", '<div class="centro">' +
        '<svg class="cruz" viewBox="0 0 24 60" aria-hidden="true"><rect x="10" y="0" width="4" height="60" rx="1" fill="currentColor"/><rect x="0" y="16" width="24" height="4" rx="1" fill="currentColor"/></svg>' +
        rub('Todos hacen la señal de la cruz.') + '<p class="e-grande">' + esc(E.signoCruz) + '</p>' +
        rub('Quien guía:') + '<p class="e-texto">' + esc(C.versiculo[0]) + '</p>' + rub('Todos:') + '<p class="e-texto"><b>' + esc(C.versiculo[1]) + '</b></p></div>');
      add(0, "Monición", '<div>' + rub('Quien guía, despacio:') + '<p class="e-grande">' + esc(x.enc.monicion) + '</p></div>');
      add(0, "Lectura breve: " + x.enc.lectura.cita, '<div class="centro">' + rub('Escuchamos la Palabra de Dios. ' + esc(x.enc.lectura.cita)) +
        '<p class="e-titulo">«' + esc(x.enc.lectura.texto) + '»</p>' + rub('Palabra de Dios. Todos: Te alabamos, Señor.') + '</div>');
      if (x.bendicion) add(0, "Bendición de la corona", '<div>' + rub(esc(x.bendicion.rubrica)) +
        '<p class="e-medio">' + esc(x.bendicion.texto) + '</p></div>');
      add(0, "Oración para encender la vela", '<div class="dos"><div>' +
        rub('Se enciende ' + esc(x.enc.vela) + (x.semana > 1 ? ', con las de los domingos anteriores' : '') + ', mientras quien guía reza:') +
        '<p class="e-texto" style="font-size:1.2em;max-width:44ch">' + esc(x.enc.oracion) + '</p>' +
        '<button class="btn vela" type="button" data-accion="encender" style="margin-top:1.1em">Encender la vela</button>' +
        '</div>' + coronaHTML() + '</div>', { tipo: "vela" });
      add(0, "Ven, Señor Jesús", '<div class="centro">' + rub('Con la vela encendida, todos dicen juntos:') +
        '<p class="e-titulo">' + esc(E.invocacion) + '.</p>' +
        '<p class="e-texto">Maranatha. Con la luz encendida empezamos la meditación de hoy.</p></div>');
    } else {
    add(0, "Encendemos la vela", '<div class="dos"><div>' +
      rub('Se enciende ' + esc(VELA_TXT[x.semana] || "la vela") + (x.semana > 1 ? ', con las de las semanas anteriores' : '') + '.') +
      '<p class="e-grande">Cristo es la luz que viene a nuestra noche.</p>' +
      '<p class="e-texto">Si en casa no tienes corona, basta una vela encendida.</p>' +
      '<button class="btn vela" type="button" data-accion="encender" style="margin-top:1.3em">Encender la vela</button>' +
      '</div>' + coronaHTML() + '</div>', { tipo: "vela" });
    add(0, "Señal de la cruz", '<div class="centro">' +
      '<svg class="cruz" viewBox="0 0 24 60" aria-hidden="true"><rect x="10" y="0" width="4" height="60" rx="1" fill="currentColor"/><rect x="0" y="16" width="24" height="4" rx="1" fill="currentColor"/></svg>' +
      rub('Todos hacen la señal de la cruz.') +
      '<p class="e-grande">' + esc(E.signoCruz) + '</p></div>');
    add(0, "Ven, Señor Jesús", '<div class="centro">' + rub('Todos dicen juntos:') +
      '<p class="e-titulo">' + esc(E.invocacion) + '.</p>' +
      '<p class="e-texto">Maranatha. Así rezaban los primeros cristianos mientras esperaban al Señor.</p></div>');
    }
    if (x.ant) add(0, "Antífona «" + x.ant.t + "»", '<div>' + rub('Antífona que la Iglesia canta hoy en Vísperas') +
      '<p class="e-grande">' + esc(x.ant.texto) + '</p></div>');

    // II. Escuchamos la Palabra
    tarjetaPaso(1);
    x.previas.forEach(function(l){
      add(1, l.etiqueta + ": " + l.cita, '<div>' + rub(esc(l.etiqueta)) +
        '<p class="e-cita">' + esc(l.cita) + '</p><span class="e-nota">Se proclama el texto en voz alta desde la Biblia.</span>' +
        '<p class="e-medio">' + esc(l.res) + '</p>' +
        (x.lecturasUrl ? '<button type="button" class="enlace-lect" data-lector-f="' + x.f + '" data-lector-et="' + l.etiqueta + '">' + (/salmo/i.test(l.etiqueta) ? 'Leer el salmo completo' : 'Leer la lectura completa') + '</button>' : '') + '</div>');
    });

    // III. Acogemos el Evangelio
    tarjetaPaso(2);
    add(2, "Evangelio: " + x.evangelio.cita, '<div>' + rub('Todos de pie. Lectura del santo Evangelio' + (x.evangelista ? ' según san ' + esc(x.evangelista) : '') + '.') +
      '<p class="e-cita">' + esc(x.evangelio.cita) + '</p><span class="e-nota">Se proclama el Evangelio del día.</span>' +
      '<p class="e-medio">' + esc(x.evangelio.res) + '</p>' +
      '<p class="e-amen">Palabra del Señor. <span class="R" aria-hidden="true">R</span>Gloria a ti, Señor Jesús.</p>' +
      (x.lecturasUrl ? '<button type="button" class="enlace-lect" data-lector-f="' + x.f + '" data-lector-et="Evangelio">Leer el Evangelio completo</button>' : '') + '</div>');
    var vid = idVideo(x.video), mp4 = /\.mp4(\?|$)/i.test(x.video || "") ? (/^(https?:)?\//.test(x.video) ? x.video : "/adviento/" + x.video) : "";
    add(2, "Video del día", '<div class="video-marco' + (vid || mp4 ? '' : ' video-vacio') + '">' +
      (mp4 ? '<video controls playsinline preload="metadata" src="' + mp4 + '" title="Video del día ' + x.n + '"></video>' : vid ? '<iframe src="https://www.youtube-nocookie.com/embed/' + vid + '?rel=0&modestbranding=1" title="Video del día ' + x.n + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>'
           : '<div>' + ICO.play + '<p class="e-medio centro">El video de 3 minutos de hoy</p><p class="e-texto centro">Aparecerá aquí en cuanto se publique.</p></div>') + '</div>', { tipo: "video" });
    add(2, "La liturgia nos enseña", '<div>' + rub('La liturgia nos enseña') +
      '<h2 class="e-cita">' + esc(x.aprende.t) + '</h2>' +
      '<p class="e-medio" style="margin-top:.55em">' + esc(x.aprende.p) + '</p></div>');
    if (x.lectura) {
      add(2, "Lectura de los Padres", '<div>' + rub(esc(x.lectura.enc)) +
        '<h2 class="e-tema">' + esc(x.lectura.tema) + '</h2>' +
        '<p class="e-lectura versal">' + esc(x.lectura.texto) + '</p></div>', { tipo: "lectura" });
      add(2, "Para nuestra vida", '<div>' + rub(x.lectura.clave.cita ? 'Lo dice ' + esc(x.padre ? enFrase(x.padre.q) : "el Padre") : 'La enseñanza de ' + esc(x.padre ? enFrase(x.padre.q) : "los Padres")) +
        '<p class="e-grande">' + (x.lectura.clave.cita ? '«' + esc(x.lectura.clave.t) + '»' : esc(x.lectura.clave.t)) + '</p>' +
        (x.padre ? autor(x.padre.q, x.padre.f) : '') +
        '<p class="rubrica e-rub" style="margin-top:1.6em">Para nuestra vida</p><p class="e-medio">' + esc(x.lectura.vida) + '</p></div>');
    } else if (x.padre) add(2, "Los Padres de la Iglesia", '<div>' + rub('De los Padres de la Iglesia') +
      '<p class="e-grande">' + esc(x.padre.d) + '</p>' + autor(x.padre.q, x.padre.f) + '</div>');

    // IV. Meditamos
    tarjetaPaso(3);
    add(3, "Reflexión", '<div><p class="e-grande versal">' + esc(x.med) + '</p></div>');
    if (x.santo) add(3, "Palabra de los santos", '<div>' + rub('Palabra de los santos') +
      '<p class="e-grande">' + (x.santo.cita ? '«' + esc(x.santo.t) + '»' : esc(x.santo.t)) + '</p>' + autor(x.santo.a, x.santo.f) + '</div>');
    add(3, "Dos preguntas", '<div>' + rub('Cada uno responde en su corazón') +
      '<ol class="preguntas">' + x.preg.map(function(q, k){ return '<li' + (k ? ' class="tarde"' : '') + '>' + esc(q) + '</li>'; }).join("") + '</ol></div>');
    add(3, "Un minuto de silencio", '<div class="silencio">' +
      '<div class="anillo"><svg viewBox="0 0 120 120"><circle class="pista" cx="60" cy="60" r="52" fill="none" stroke-width="5"/><circle class="avance" cx="60" cy="60" r="52" fill="none" stroke-width="5" stroke-dasharray="326.7" stroke-dashoffset="326.7"/></svg><div class="seg" data-seg>60</div></div>' +
      '<div>' + rub('Un minuto de silencio') +
      '<p class="e-grande" data-sil-txt>Nos quedamos en silencio con Jesús y dejamos que su Palabra resuene en el corazón.</p>' +
      '<button class="btn vela" type="button" data-accion="silencio" style="margin-top:1.2em">Empezar el minuto</button></div></div>', { tipo: "silencio" });

    // V. Oramos
    tarjetaPaso(4);
    x.preces.forEach(function(p, k){
      add(4, "Oración de los fieles, " + (k + 1) + " de " + x.preces.length, '<div>' +
        rub(k === 0 ? 'A cada intención respondemos: Ven, Señor Jesús.' : 'Intención ' + (k + 1) + ' de ' + x.preces.length) +
        '<p class="e-grande">' + esc(p) + '</p>' +
        '<p class="e-resp tarde"><span class="R" aria-hidden="true">R</span>Ven, Señor Jesús.</p></div>');
    });
    add(4, "Padrenuestro", '<div>' + rub('Con las palabras que Jesús nos enseñó, decimos juntos:') +
      '<p class="e-medio" style="max-width:42ch">' + esc(E.padrenuestro) + '</p></div>');

    // VI. Vivimos
    tarjetaPaso(5);
    add(5, "Oración final", '<div>' + rub('Oración final') +
      '<p class="e-grande">' + esc(x.oracion) + '</p>' +
      '<p class="e-texto">El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna. <b>Amén.</b></p></div>');
    add(5, "Propósito del día", '<div>' + rub('Nuestro propósito para hoy') +
      '<p class="e-grande">' + esc(x.vivir) + '</p>' +
      '<button class="btn vela" type="button" data-accion="vivido" style="margin-top:1.4em">' + ICO.hecho.replace('<svg', '<svg width="22" height="22"') + 'Hemos vivido este día</button></div>', { tipo: "final" });
    return L;
  }

  function pintarEscaleta(){
    var ol = $("#escaleta");
    ol.innerHTML = PASOS.map(function(p, k){
      return '<li data-p="' + k + '"><button type="button" aria-label="Ir al paso ' + (k + 1) + ': ' + p + '"><span class="barra"><i></i></span><span class="nombre">' + ROM[k] + '. ' + p + '</span></button></li>';
    }).join("");
    [].forEach.call(ol.querySelectorAll("button"), function(b, k){
      b.addEventListener("click", function(){ var j = escenas.findIndex(function(s){ return s.paso === k; }); if (j >= 0) ir(j); });
    });
  }
  function actualizarEscaleta(){
    var esc0 = escenas[pos], p = esc0.paso;
    [].forEach.call($("#escaleta").children, function(li, k){
      var deEste = escenas.map(function(s, j){ return s.paso === k ? j : -1; }).filter(function(j){ return j >= 0; });
      var pct = 0;
      if (p > k) pct = 100;
      else if (p === k) pct = Math.round(((deEste.indexOf(pos) + 1) / deEste.length) * 100);
      li.querySelector(".barra i").style.setProperty("--p", pct + "%");
      li.classList.toggle("hecho", p > k);
      li.classList.toggle("actual", p === k);
    });
  }

  function abrirDia(i, inicio){
    idx = i; X = DIA.datos(i); escenas = construir(X);
    var tv = $("#vTv");
    tv.style.setProperty("--color-dia", colorDe(D[i]));
    $("#tvQue").innerHTML = "<b>Encuentro de Adviento</b>Día " + X.n + " de 26, " + esc(X.fecha);
    limpiarDireccion();
    mostrar("vTv");
    pintarEscaleta();
    pos = -1; ir(inicio || 0, true);
    tv.focus && tv.setAttribute("tabindex", "-1");
    tv.focus({ preventScroll: true });
  }

  function ir(j, sinBarrido){
    j = Math.max(0, Math.min(escenas.length - 1, j));
    if (j === pos) return;
    var esc0 = escenas[j], cont = $("#escenario");
    var vieja = cont.querySelector(".escena:not(.sale)");
    if (vieja && !reducido) { vieja.classList.add("sale"); setTimeout(function(){ vieja.remove(); }, 460); }
    else if (vieja) vieja.remove();
    var el = document.createElement("div");
    el.className = "escena entra" + (esc0.tipo ? " es-" + esc0.tipo : "");
    el.innerHTML = esc0.html;
    cont.appendChild(el);
    pos = j;
    if (!sinBarrido && !reducido) { var b = $("#barrido"); b.classList.remove("va"); void b.offsetWidth; b.classList.add("va"); }
    // tercio inferior
    var t = $("#tercio");
    $("#tercioPaso").innerHTML = esc0.paso < 0 ? '<b>' + X.n + '</b><span>Día ' + X.n + ' de 26</span>' : '<b>' + ROM[esc0.paso] + '</b><span>' + PASOS[esc0.paso] + '</span>';
    $("#tercioLbl").innerHTML = '<span>' + esc(esc0.paso < 0 ? X.titulo : esc0.lbl) + (esc0.paso < 0 ? '<em>' + esc(X.cel) + '</em>' : '') + '</span>';
    t.classList.remove("anima"); void t.offsetWidth; t.classList.add("anima");
    actualizarEscaleta();
    $("#bAnt").disabled = pos === 0;
    // fondo que se mueve con el paso
    prepararEscena(el, esc0);
  }

  var silencioT = null;
  function prepararEscena(el, s){
    clearInterval(silencioT);
    var svg = el.querySelector(".corona svg");
    if (svg) {
      velasTv = corona(svg);
      var n = X.semana || 1;
      if (s.tipo === "vela") {
        encender(velasTv, n - 1);
        var fig = el.querySelector(".corona"); fig.classList.add("pide");
        var sig = velasTv[n - 1]; sig.classList.add("siguiente");
        s.pendiente = true;
        var btnV = el.querySelector('[data-accion="encender"]');
        var hacer = function(){ if (!s.pendiente) return; s.pendiente = false; sig.classList.remove("apagada"); fig.classList.remove("pide"); btnV.textContent = "La vela está encendida"; btnV.disabled = true; };
        sig.addEventListener("click", hacer); btnV.addEventListener("click", hacer);
        s.accion = hacer;
      } else if (s.previa) {
        encender(velasTv, n - 1);
      } else {
        encender(velasTv, 0);
        if (reducido) encender(velasTv, n);
        else velasTv.forEach(function(g, k){ if (k < n) setTimeout(function(){ g.classList.remove("apagada"); }, 500 + k * 420); });
      }
    }
    if (s.tipo === "silencio") {
      var btn = el.querySelector('[data-accion="silencio"]'), seg = el.querySelector("[data-seg]"), arco = el.querySelector(".avance"), txt = el.querySelector("[data-sil-txt]");
      var total = 60, L = 326.7;
      btn.addEventListener("click", function(){
        var t = total; btn.disabled = true; btn.textContent = "En silencio…";
        seg.textContent = t; arco.style.strokeDashoffset = L;
        silencioT = setInterval(function(){
          t--; seg.textContent = t; arco.style.strokeDashoffset = (L * t / total).toFixed(1);
          if (t <= 0) {
            clearInterval(silencioT); seg.textContent = "Amén"; seg.style.fontSize = "clamp(44px,5vw,96px)";
            txt.textContent = "Terminó el minuto. Guardamos en el corazón lo que Dios nos dijo.";
            btn.textContent = "Seguimos"; btn.disabled = false; btn.onclick = siguiente;
          }
        }, 1000);
      });
    }
    var bv = el.querySelector('[data-accion="vivido"]');
    if (bv) bv.addEventListener("click", abrirVivido);
  }

  function siguiente(){
    var s = escenas[pos];
    if (s && s.pendiente && s.accion) { s.accion(); return; }
    if (pos >= escenas.length - 1) { abrirVivido(); return; }
    ir(pos + 1);
  }
  function anterior(){ ir(pos - 1); }

  /* la dirección queda siempre limpia: divinadataoficial.com/encuentro */
  function limpiarDireccion(){ try { if (location.hash || location.search) history.replaceState(null, "", location.pathname); } catch(e){} }
  function enPantallaCompleta(){ return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function salirDePantallaCompleta(){
    try {
      if (!enPantallaCompleta()) return;
      var salir = document.exitFullscreen || document.webkitExitFullscreen;
      var r = salir && salir.call(document);
      if (r && typeof r.catch === "function") r.catch(function(){});
    } catch(e){}
  }
  function salirTv(){
    clearInterval(silencioT);
    $("#vVivido").hidden = true;
    salirDePantallaCompleta();
    limpiarDireccion();
    idx = -1;
    $("#escenario").innerHTML = "";
    iniciarSala();
  }
  function pantallaCompleta(){
    try {
      if (enPantallaCompleta()) { salirDePantallaCompleta(); return; }
      var el = document.documentElement, entrar = el.requestFullscreen || el.webkitRequestFullscreen;
      var r = entrar && entrar.call(el);
      if (r && typeof r.catch === "function") r.catch(function(){});
    } catch(e){}
  }

  /* ---------- 4. Día vivido ---------- */
  function invitaWa(x){
    var t = "🕯️ Adviento día a día con Divina Data\nDía " + x.n + " de 26: «" + x.titulo + "» (" + x.fecha + ").\n\n" +
            ((window.ENCENDIDO || {}).juntos || "Lo vivimos juntos cada noche a las 10:00 p. m.") + "\n\nEntra aquí: " + URL_PAGINA +
            (A.grupo ? "\nGrupo de WhatsApp: " + A.grupo : "");
    return "https://wa.me/?text=" + encodeURIComponent(t);
  }
  function enlaceWa(x){
    var t = "🕯️ Hoy vivimos el día " + x.n + " del Adviento con Divina Data: «" + x.titulo + "».\n\n" +
            "Mi propósito: " + x.vivir + "\n\nRecorre la ruta de oración de cada día y conoce todo lo que ofrece Divina Data: " + URL_PAGINA;
    return "https://wa.me/?text=" + encodeURIComponent(t);
  }
  function abrirVivido(){
    if (!X) return;
    vividos[X.f] = Date.now(); guardar(CLAVE_VIV, vividos);
    var v = $("#vVivido");
    $("#vivQue").textContent = "Día " + X.n + " de 26, vivido el " + X.fecha;
    $("#vivTit").textContent = X.titulo;
    var html = DIA.resumen(X);
    var cuerpo = $("#vivCuerpo"); cuerpo.innerHTML = html;
    var pdf = $("#vivPdf"); pdf.href = X.pdf; pdf.setAttribute("download", X.pdfNombre);
    $("#vivWa").href = enlaceWa(X);
    var sig = $("#vivSig"), j = idx + 1;
    if (j < D.length) {
      sig.hidden = false;
      sig.innerHTML = abierto(D[j]) ? 'Pasar al día ' + (j + 1) + ': ' + esc(D[j].titulo) : 'El día ' + (j + 1) + ' se abre el ' + esc(DIA.fechaLarga(D[j].f));
      sig.disabled = !abierto(D[j]);
    } else { sig.hidden = true; }
    v.hidden = false; v.classList.remove("abre"); void v.offsetWidth; v.classList.add("abre");
    $(".vivido-caja").scrollTop = 0;
    setTimeout(function(){ $("#vivCerrar").focus(); }, 50);
  }
  function cerrarVivido(){ $("#vVivido").hidden = true; }
  function diaSiguiente(){
    var j = idx + 1;
    if (j >= D.length || !abierto(D[j])) return;
    cerrarVivido(); abrirDia(j, 0);
  }
  $("#vivSig").addEventListener("click", diaSiguiente);
  $("#vivCerrar").addEventListener("click", cerrarVivido);
  $("#vivSala").addEventListener("click", function(){ cerrarVivido(); salirTv(); });
  $("#vVivido").addEventListener("click", function(e){ if (e.target.id === "vVivido") cerrarVivido(); });

  /* ---------- controles ---------- */
  $("#bSig").addEventListener("click", siguiente);
  $("#bAnt").addEventListener("click", anterior);
  $("#bSalir").addEventListener("click", salirTv);
  $("#bPantalla").addEventListener("click", pantallaCompleta);
  document.addEventListener("keydown", function(e){
    if (!$("#vVivido").hidden) {
      if (e.key === "Escape") cerrarVivido();
      else if ((e.key === "ArrowRight" || e.key === "PageDown") && !$("#vivSig").hidden && !$("#vivSig").disabled) { e.preventDefault(); diaSiguiente(); }
      return;
    }
    if ($("#vTv").hidden) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    var k = e.key;
    if ((k === " " || k === "Enter") && (tag === "button" || tag === "a")) return;
    if (k === "ArrowRight" || k === "PageDown" || k === " " || k === "Enter") { e.preventDefault(); siguiente(); }
    else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); anterior(); }
    else if (k === "Home") { e.preventDefault(); ir(0); }
    else if (k === "End") { e.preventDefault(); ir(escenas.length - 1); }
    else if (k === "f" || k === "F") { pantallaCompleta(); }
    else if (k === "Escape" && !enPantallaCompleta()) { salirTv(); }
  });
  // deslizar en celulares
  var x0 = null, y0 = null;
  $("#escenario").addEventListener("touchstart", function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  $("#escenario").addEventListener("touchend", function(e){
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { dx < 0 ? siguiente() : anterior(); }
  });
  // los controles se atenúan cuando quien guía no mueve el mouse
  var quietoT = null;
  function despierta(){ var tv = $("#vTv"); tv.classList.remove("quieto"); clearTimeout(quietoT); if (matchMedia("(hover:hover)").matches) quietoT = setTimeout(function(){ tv.classList.add("quieto"); }, 3500); }
  document.addEventListener("mousemove", despierta); document.addEventListener("keydown", despierta);

  // reloj (hora de Lima)
  function reloj(){
    try { $("#reloj").textContent = new Intl.DateTimeFormat("es-PE", { timeZone: "America/Lima", hour: "numeric", minute: "2-digit", hour12: true }).format(new Date()).replace(/\s?a\.?\s?m\.?/i, " a. m.").replace(/\s?p\.?\s?m\.?/i, " p. m."); } catch(e){}
  }
  reloj(); setInterval(reloj, 15000);

  window.addEventListener("hashchange", function(){
    if (!sesionAbierta()) return;
    var m = location.hash.match(/^#dia-(\d{4}-\d{2}-\d{2})$/);
    var i = m ? D.findIndex(function(d){ return d.f === m[1]; }) : -1;
    if (i >= 0 && i !== idx && abierto(D[i])) abrirDia(i, 0);
  });

  /* ---------- arranque ---------- */
  if (sesionAbierta()) entrar(); else iniciarEntrada();
})();
