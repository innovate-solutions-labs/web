// Configuración del sitio: cambia aquí el número de WhatsApp
(function () {
  var WHATSAPP = '593998386074';
  // data-wa="clave" elige el mensaje; sin clave se usa el de la tienda (o el general en la portada)
  var MENSAJES = {
    tienda: 'Hola, vengo de la página web y quiero información sobre mi tienda online.',
    grupo: 'Hola, vengo de la página web de Innovate Solutions Group y quiero información.',
    software: 'Hola, vengo de la página web y quiero cotizar un software para mi empresa.',
    apps: 'Hola, vengo de la página web y quiero información sobre sus aplicaciones.'
  };
  var base = document.body.getAttribute('data-mensaje') || 'tienda';
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var texto = MENSAJES[a.getAttribute('data-wa')] || MENSAJES[base];
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
  });
  document.getElementById('anio') && (document.getElementById('anio').textContent = new Date().getFullYear());

  var top = document.querySelector('.top');
  function onScroll() { top && top.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Aparición suave al desplazarse (una sola vez). Sin JavaScript todo se ve igual.
  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -60px 0px' });
  items.forEach(function (el) {
    // lo que ya está a la vista al cargar no se esconde
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.classList.add('wait'); io.observe(el);
  });
})();
