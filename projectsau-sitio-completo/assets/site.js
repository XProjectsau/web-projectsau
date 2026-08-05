/* Nav + footer compartidos. Se definen UNA vez; cada pagina inserta placeholders
   <div id="site-nav"></div> y <div id="site-footer"></div>. */
(function(){
  var LOGO='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#64b5f6"/><stop offset="100%" stop-color="#1e88e5"/></linearGradient></defs><rect x="4" y="4" width="56" height="56" rx="14" fill="url(#lg)"/><path d="M22 18 L14 32 L22 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 18 L50 32 L42 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><line x1="32" y1="22" x2="32" y2="42" stroke="#bbdefb" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="32" r="2.5" fill="#fff"/></svg>';
  var LINKS=[
    ['/#casos','Casos'],
    ['/mgtm.html','MGTM'],
    ['/igtm.html','IGTM'],
    ['/observatorio.html','Observatorio'],
    ['/blog.html','Blog'],
    ['/sobre-nosotros.html','Sobre nosotros']
  ];
  var path=location.pathname.replace(/index\.html$/,'') || '/';
  function isActive(href){ if(href==='/') return path==='/'; return path.indexOf(href)===0; }
  var linksHtml=LINKS.map(function(l){
    return '<li><a href="'+l[0]+'"'+(isActive(l[0])?' class="active"':'')+'>'+l[1]+'</a></li>';
  }).join('');
  var nav='<nav class="site"><div class="in">'+
    '<a href="/" class="logo">'+LOGO+'Project SAU</a>'+
    '<button class="navtoggle" aria-label="Menu">&#9776;</button>'+
    '<ul class="links">'+linksHtml+'<li><a href="/autoevaluacion-igtm.html" class="cta">Evaluacion gratuita</a></li></ul>'+
    '</div></nav>';
  var footer='<footer class="site"><div class="cols">'+
    '<div class="brand"><a href="/" class="logo" style="color:#1a2230">'+LOGO+'Project SAU</a>'+
    '<p>Modelo, indice y herramientas para medir y mejorar la gestion tecnologica de la microempresa espanola.</p></div>'+
    '<div><h4>Ecosistema</h4><ul>'+
      '<li><a href="/mgtm.html">MGTM (modelo)</a></li>'+
      '<li><a href="/igtm.html">IGTM (indice)</a></li>'+
      '<li><a href="/observatorio.html">Observatorio</a></li>'+
      '<li><a href="/producto.html">SentriaSec</a></li></ul></div>'+
    '<div><h4>Recursos</h4><ul>'+
      '<li><a href="/autoevaluacion-igtm.html">Autoevaluacion</a></li>'+
      '<li><a href="/recursos.html">Descargas</a></li>'+
      '<li><a href="/blog.html">Blog</a></li>'+
      '<li><a href="/faq.html">Preguntas frecuentes</a></li></ul></div>'+
    '<div><h4>Legal</h4><ul>'+
      '<li><a href="/legal/aviso-legal.html">Aviso legal</a></li>'+
      '<li><a href="/legal/privacidad.html">Privacidad</a></li>'+
      '<li><a href="/legal/cookies.html">Cookies</a></li>'+
      '<li><a href="/contacto.html">Contacto</a></li></ul></div>'+
    '</div><div class="bottom">&copy; 2026 Project SAU &middot; El Observatorio de la Gestion Tecnologica de la Microempresa es una iniciativa de investigacion de Project SAU.</div></footer>';
  function inject(id,html){var el=document.getElementById(id);if(el)el.outerHTML=html;}
  inject('site-nav',nav);
  inject('site-footer',footer);
  var t=document.querySelector('.navtoggle');
  if(t)t.addEventListener('click',function(){document.querySelector('nav.site .links').classList.toggle('open');});
})();
