// Pestañas de las aplicaciones. Sin JavaScript se ven las tres, una bajo otra.
(function () {
  var lista = document.querySelector('[role="tablist"]');
  if (!lista) return;
  var tabs = [].slice.call(lista.querySelectorAll('[role="tab"]'));
  document.body.classList.add('con-pestanas');
  function elegir(i, foco) {
    tabs.forEach(function (t, n) {
      var si = n === i;
      t.setAttribute('aria-selected', si);
      t.tabIndex = si ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).classList.toggle('activo', si);
    });
    if (foco) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { elegir(i); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); elegir((i + d + tabs.length) % tabs.length, true); }
    });
  });
  elegir(0);
})();
