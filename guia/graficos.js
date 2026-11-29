/* Gráficos de la Guía para el aula · Divina Data
   Cada gráfico recibe { pintar: true|false, nivel: 0-13, semana: 1-4 } y devuelve un SVG.
   pintar = contornos para colorear (Inicial y primeros grados). */
window.GRAF = (function(){
  var F = "font-family:Atkinson Hyperlegible,Arial,sans-serif";
  function col(c, o){ return o.pintar ? "#FFFFFF" : c; }
  function vela(x, y, h, c, lit, o){
    var s = '<rect x="' + (x - 11) + '" y="' + (y - h) + '" width="22" height="' + h + '" rx="3" fill="' + col(c, o) + '" stroke="#3B2F63" stroke-width="2"/>';
    s += '<line x1="' + x + '" y1="' + (y - h) + '" x2="' + x + '" y2="' + (y - h - 8) + '" stroke="#3B2F63" stroke-width="2"/>';
    if (lit) s += '<path d="M' + x + ' ' + (y - h - 36) + ' C' + (x + 12) + ' ' + (y - h - 22) + ' ' + (x + 9) + ' ' + (y - h - 8) + ' ' + x + ' ' + (y - h - 6) + ' C' + (x - 9) + ' ' + (y - h - 8) + ' ' + (x - 12) + ' ' + (y - h - 22) + ' ' + x + ' ' + (y - h - 36) + 'Z" fill="' + col("#F2B45A", o) + '" stroke="#C97C1A" stroke-width="1.6"/>';
    return s;
  }
  function corona(o){
    var n = o.semana || 1, nombres = ["Velar", "Preparar el camino", "Alegrarse", "Acoger"], cols = ["#7A5AC8", "#7A5AC8", "#E58FB0", "#7A5AC8"];
    var s = '<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" style="' + F + '">';
    s += '<ellipse cx="180" cy="150" rx="150" ry="46" fill="' + col("#4C9A5B", o) + '" stroke="#2E6B3A" stroke-width="3"/>';
    s += '<ellipse cx="180" cy="150" rx="104" ry="26" fill="' + (o.pintar ? "#FFFFFF" : "#FBF7EE") + '" stroke="#2E6B3A" stroke-width="2"/>';
    for (var k = 0; k < 14; k++) { var a = k / 14 * Math.PI * 2, x = 180 + 128 * Math.cos(a), y = 150 + 36 * Math.sin(a); s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="13" ry="6" transform="rotate(' + (a * 57.3 + 90).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + col("#3E8A4D", o) + '" stroke="#2E6B3A" stroke-width="1.2"/>'; }
    var X = [80, 140, 220, 280], Y = [158, 132, 132, 158], H = [70, 64, 64, 70];
    for (var j = 0; j < 4; j++) s += vela(X[j], Y[j], H[j], cols[j], j < n, o);
    if (o.nivel >= 3) for (var m = 0; m < 4; m++) s += '<text x="' + X[m] + '" y="' + (m === 0 || m === 3 ? 218 : 212) + '" font-size="10.5" text-anchor="middle" fill="#3B2F63" font-weight="700">' + (m + 1) + '.ª semana</text>';
    if (o.nivel >= 5) s = s.replace('</svg>', '') + '<text x="180" y="20" font-size="12" text-anchor="middle" fill="#3B2F63">' + nombres.map(function(t, q){ return (q + 1) + '. ' + t; }).join("  ·  ") + '</text>';
    return s + '</svg>';
  }
  function ano(o){
    var seg = [["Adviento", 4, "#7A5AC8"], ["Navidad", 3, "#F3E9CF"], ["T. Ordinario", 6, "#4C9A5B"], ["Cuaresma", 6, "#7A5AC8"], ["Pascua", 7, "#F3E9CF"], ["Tiempo Ordinario", 26, "#4C9A5B"]];
    var tot = 52, cx = 180, cy = 118, R = 98, r = 46, a0 = -Math.PI / 2, s = '<svg viewBox="-55 0 470 236" xmlns="http://www.w3.org/2000/svg" style="' + F + '">';
    seg.forEach(function(g){
      var a1 = a0 + g[1] / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0;
      var p = function(rr, a){ return (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1); };
      s += '<path d="M' + p(R, a0) + ' A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + p(R, a1) + ' L' + p(r, a1) + ' A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + p(r, a0) + 'Z" fill="' + col(g[2], o) + '" stroke="#3B2F63" stroke-width="1.6"/>';
      var am = (a0 + a1) / 2, lx = cx + (R + 20) * Math.cos(am), ly = cy + (R + 16) * Math.sin(am);
      s += '<text x="' + lx.toFixed(0) + '" y="' + ly.toFixed(0) + '" font-size="10.5" font-weight="700" text-anchor="' + (Math.cos(am) > .2 ? "start" : Math.cos(am) < -.2 ? "end" : "middle") + '" fill="#3B2F63">' + g[0] + '</text>';
      a0 = a1;
    });
    s += '<text x="' + cx + '" y="' + (cy - 4) + '" font-size="11" text-anchor="middle" font-weight="700" fill="#3B2F63">Año</text><text x="' + cx + '" y="' + (cy + 10) + '" font-size="11" text-anchor="middle" font-weight="700" fill="#3B2F63">litúrgico</text>';
    s += '<path d="M180 4 L180 22" stroke="#A32A1E" stroke-width="2.4"/><path d="M180 22 l-4 -7 h8z" fill="#A32A1E"/><text x="174" y="12" font-size="9.5" fill="#A32A1E" font-weight="700" text-anchor="end">Hoy empieza</text>';
    return s + '</svg>';
  }
  function venidas(o){
    var s = '<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" style="' + F + '">';
    s += '<line x1="30" y1="96" x2="330" y2="96" stroke="#3B2F63" stroke-width="3"/><path d="M330 96 l-12 -7 v14z" fill="#3B2F63"/>';
    var P = [[60, "1.ª venida", "En Belén:", "nació humilde", "#E9C98E"], [180, "Venida de cada día", "Hoy: en la Palabra,", "los sacramentos y el prójimo", "#B7A6E6"], [300, "Venida gloriosa", "Al final de los tiempos:", "vendrá con gloria", "#F2B45A"]];
    P.forEach(function(q){
      s += '<circle cx="' + q[0] + '" cy="96" r="22" fill="' + col(q[4], o) + '" stroke="#3B2F63" stroke-width="2.4"/>';
      s += '<text x="' + q[0] + '" y="56" font-size="11.5" font-weight="700" text-anchor="middle" fill="#3B2F63">' + q[1] + '</text>';
      s += '<text x="' + q[0] + '" y="140" font-size="10" text-anchor="middle" fill="#3B2F63">' + q[2] + '</text><text x="' + q[0] + '" y="154" font-size="10" text-anchor="middle" fill="#3B2F63">' + q[3] + '</text>';
    });
    s += '<path d="M54 100 l6 -14 l6 14 M57 95 h6" stroke="#3B2F63" stroke-width="1.8" fill="none"/>';
    s += '<path d="M172 90 h16 M180 82 v16" stroke="#3B2F63" stroke-width="2.4"/>';
    s += '<path d="M300 84 l3.5 7 7.5 1 -5.5 5 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.5 -5 7.5 -1z" fill="' + (o.pintar ? "#FFFFFF" : "#FFF6DC") + '" stroke="#3B2F63" stroke-width="1.4"/>';
    if (o.nivel >= 9) s += '<text x="180" y="186" font-size="10.5" text-anchor="middle" fill="#A32A1E" font-style="italic">San Bernardo: «la venida intermedia es el camino de la primera a la última»</text>';
    return s + '</svg>';
  }
  function cadena(o){
    var P = [["Jesús", "llama", "#F2B45A"], ["Andrés", "lo sigue", "#C8463F"], ["Pedro", "es invitado", "#E9C98E"], ["La Iglesia", "anuncia", "#B7A6E6"], ["Tú", "eres enviado", "#4C9A5B"]];
    var s = '<svg viewBox="0 0 380 170" xmlns="http://www.w3.org/2000/svg" style="' + F + '">';
    P.forEach(function(q, k){
      var x = 38 + k * 76;
      if (k < 4) s += '<path d="M' + (x + 26) + ' 78 H' + (x + 50) + '" stroke="#3B2F63" stroke-width="2.4"/><path d="M' + (x + 50) + ' 78 l-8 -5 v10z" fill="#3B2F63"/>';
      s += '<circle cx="' + x + '" cy="78" r="26" fill="' + col(q[2], o) + '" stroke="#3B2F63" stroke-width="2.4"/>';
      s += '<circle cx="' + x + '" cy="70" r="7" fill="' + (o.pintar ? "#FFFFFF" : "#FFF6DC") + '" stroke="#3B2F63" stroke-width="1.6"/><path d="M' + (x - 11) + ' 92 q11 -16 22 0" fill="none" stroke="#3B2F63" stroke-width="1.6"/>';
      s += '<text x="' + x + '" y="124" font-size="12" font-weight="700" text-anchor="middle" fill="#3B2F63">' + q[0] + '</text>';
      if (o.nivel >= 3) s += '<text x="' + x + '" y="139" font-size="10" text-anchor="middle" fill="#3B2F63">' + q[1] + '</text>';
    });
    s += '<text x="190" y="26" font-size="12" text-anchor="middle" fill="#A32A1E" font-weight="700">' + (o.nivel >= 3 ? "La cadena del anuncio: «Hemos encontrado al Mesías» (Jn 1,41)" : "Jesús me llama") + '</text>';
    if (o.nivel >= 5) s += '<text x="190" y="160" font-size="10" text-anchor="middle" fill="#3B2F63" font-style="italic">«¿Cómo creerán si nadie les anuncia?» (Rom 10,14)</text>';
    return s + '</svg>';
  }
  /* Iconos sencillos centrados en (0,0), unos 26 px */
  var ICO = {
    cruz: '<path d="M0 -12 V12 M-8 -4 H8" stroke="#3B2F63" stroke-width="3" stroke-linecap="round"/>',
    corazon: '<path d="M0 10 C-14 0 -12 -10 -5 -10 C-2 -10 0 -7 0 -5 C0 -7 2 -10 5 -10 C12 -10 14 0 0 10Z" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.8"/>',
    estrella: '<path d="M0 -12 l3.5 7.5 8 1 -6 5.5 1.6 8 -7.1 -4 -7.1 4 1.6 -8 -6 -5.5 8 -1z" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6"/>',
    pan: '<path d="M-11 4 C-11 -8 11 -8 11 4 Z M-11 4 H11" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.8"/><path d="M-5 -3 l2 -3 M0 -4 l2 -3 M5 -3 l2 -3" stroke="#3B2F63" stroke-width="1.4"/>',
    casa: '<path d="M-11 0 L0 -11 L11 0 M-8 -2 V10 H8 V-2" fill="none" stroke="#3B2F63" stroke-width="2" stroke-linejoin="round"/><rect x="-3" y="3" width="6" height="7" fill="#3B2F63"/>',
    roca: '<path d="M-12 9 L-8 -3 L-1 -8 L7 -5 L12 9 Z" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.8"/>',
    ojo: '<path d="M-12 0 Q0 -11 12 0 Q0 11 -12 0Z" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.8"/><circle r="3.6" fill="#3B2F63"/>',
    mano: '<path d="M-7 10 V-2 M-7 -2 V-9 M-3 -2 V-11 M1 -2 V-10 M5 0 V-7 M-7 10 H5 Q9 6 9 0 L5 0" fill="none" stroke="#3B2F63" stroke-width="1.8" stroke-linecap="round"/>',
    vela: '<rect x="-4" y="-4" width="8" height="15" rx="1.5" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6"/><path d="M0 -14 C4 -10 3 -6 0 -6 C-3 -6 -4 -10 0 -14Z" fill="#F2B45A" stroke="#3B2F63" stroke-width="1.2"/>',
    libro: '<path d="M0 -7 C-4 -10 -9 -10 -12 -8 V9 C-9 7 -4 7 0 10 C4 7 9 7 12 9 V-8 C9 -10 4 -10 0 -7Z M0 -7 V10" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6"/>',
    paloma: '<path d="M-12 2 Q-4 -2 0 -8 Q2 -2 6 -3 L12 -7 L9 1 Q4 9 -6 6 Z" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6" stroke-linejoin="round"/>',
    corona: '<path d="M-11 7 L-11 -6 L-5 0 L0 -9 L5 0 L11 -6 L11 7 Z" fill="#F2B45A" stroke="#3B2F63" stroke-width="1.6" stroke-linejoin="round"/>',
    sol: '<circle r="6" fill="#F2B45A" stroke="#3B2F63" stroke-width="1.6"/><path d="M0 -13 V-9 M0 9 V13 M-13 0 H-9 M9 0 H13 M-9 -9 l3 3 M6 6 l3 3 M9 -9 l-3 3 M-6 6 l-3 3" stroke="#3B2F63" stroke-width="1.6" stroke-linecap="round"/>',
    persona: '<circle cy="-6" r="5" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6"/><path d="M-10 11 Q0 -6 10 11" fill="none" stroke="#3B2F63" stroke-width="1.8"/>',
    nino: '<circle cy="-4" r="4.5" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6"/><path d="M-7 11 Q0 -1 7 11" fill="none" stroke="#3B2F63" stroke-width="1.8"/>',
    voz: '<path d="M-10 -4 H-5 L3 -10 V10 L-5 4 H-10 Z" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 -5 Q11 0 7 5" fill="none" stroke="#3B2F63" stroke-width="1.6"/>',
    camino: '<path d="M-6 12 Q-2 0 -5 -12 M6 12 Q2 0 5 -12" fill="none" stroke="#3B2F63" stroke-width="1.8"/><path d="M0 9 V5 M0 1 V-3 M0 -7 V-10" stroke="#3B2F63" stroke-width="1.6"/>',
    agua: '<path d="M0 -12 C6 -4 9 0 9 4 A9 9 0 0 1 -9 4 C-9 0 -6 -4 0 -12Z" fill="#B7D8EE" stroke="#3B2F63" stroke-width="1.6"/>',
    llave: '<circle cx="-5" cy="0" r="5" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.8"/><path d="M0 0 H12 M8 0 V5 M11 0 V4" stroke="#3B2F63" stroke-width="1.8"/>',
    musica: '<path d="M-4 8 V-9 L9 -12 V5" fill="none" stroke="#3B2F63" stroke-width="1.8"/><circle cx="-7" cy="8" r="3.4" fill="#3B2F63"/><circle cx="6" cy="5" r="3.4" fill="#3B2F63"/>',
    rosa: '<circle r="6" fill="#E58FB0" stroke="#3B2F63" stroke-width="1.6"/><path d="M0 6 V13 M0 10 Q-5 8 -6 5" fill="none" stroke="#3B2F63" stroke-width="1.6"/>',
    trigo: '<path d="M0 12 V-12" stroke="#3B2F63" stroke-width="1.6"/><path d="M0 -9 l-4 -3 M0 -9 l4 -3 M0 -4 l-5 -3 M0 -4 l5 -3 M0 1 l-5 -3 M0 1 l5 -3" stroke="#3B2F63" stroke-width="1.6"/>',
    nube: '<path d="M-10 6 A5 5 0 0 1 -9 -3 A7 7 0 0 1 4 -6 A6 6 0 0 1 11 6 Z" fill="#FFF6DC" stroke="#3B2F63" stroke-width="1.6"/>'
  };
  /* Esquema del día: lee window.GUIA.flujo = { t, tk, pie, nodos: [[nombre, detalle, color, icono]] } */
  function flujo(o){
    var D = (window.GUIA && window.GUIA.flujo) || { nodos: [] }, N = D.nodos, n = N.length || 1, W = 380, paso = (W - 60) / Math.max(1, n - 1);
    var s = '<svg viewBox="0 0 ' + W + ' 176" xmlns="http://www.w3.org/2000/svg" style="' + F + '">';
    N.forEach(function(q, k){
      var x = n === 1 ? W / 2 : 30 + k * paso;
      if (k < n - 1) s += '<path d="M' + (x + 27) + ' 80 H' + (x + paso - 30) + '" stroke="#3B2F63" stroke-width="2.4"/><path d="M' + (x + paso - 30) + ' 80 l-8 -5 v10z" fill="#3B2F63"/>';
      s += '<circle cx="' + x + '" cy="80" r="26" fill="' + col(q[2] || "#E9C98E", o) + '" stroke="#3B2F63" stroke-width="2.4"/>';
      s += '<g transform="translate(' + x + ' 80)">' + (ICO[q[3]] || ICO.estrella).replace(/#FFF6DC|#F2B45A|#B7D8EE|#E58FB0/g, function(c){ return o.pintar ? "#FFFFFF" : c; }) + '</g>';
      s += '<text x="' + x + '" y="126" font-size="11.5" font-weight="700" text-anchor="middle" fill="#3B2F63">' + q[0] + '</text>';
      if (o.nivel >= 3 && q[1]) s += '<text x="' + x + '" y="141" font-size="9.6" text-anchor="middle" fill="#3B2F63">' + q[1] + '</text>';
    });
    s += '<text x="' + (W / 2) + '" y="26" font-size="12" text-anchor="middle" fill="#A32A1E" font-weight="700">' + (o.nivel >= 3 ? (D.t || "") : (D.tk || D.t || "")) + '</text>';
    if (o.nivel >= 5 && D.pie) s += '<text x="' + (W / 2) + '" y="164" font-size="10" text-anchor="middle" fill="#3B2F63" font-style="italic">' + D.pie + '</text>';
    return s + '</svg>';
  }
  return { corona: corona, ano: ano, venidas: venidas, cadena: cadena, flujo: flujo };
})();
