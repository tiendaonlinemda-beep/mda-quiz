/* Destaca la categoría VERANO en el menú (computadora y celular) */
(function () {
  var COLOR = '#c71f3e'; // <-- cambiar acá el color

  if (document.getElementById('mda-destacar-verano')) return;

  var style = document.createElement('style');
  style.id = 'mda-destacar-verano';
  style.textContent =
    'a.nav-list-link[href*="/verano-"],' +
    'a.nav-list-link[href*="/verano-"]:hover{' +
      'color:' + COLOR + ' !important;' +
      'font-weight:700 !important;' +
    '}';
  document.head.appendChild(style);
})();
