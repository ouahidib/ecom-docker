/* Correctif : le wro.js de eureka-server 5.1.0 est vide. On charge le JS de Bootstrap
   (menu replié de la barre de navigation, onglets de la page "Last 1000 since startup"). */
(function () {
  var s = document.createElement('script');
  s.src = '/webjars/bootstrap/5.3.8/js/bootstrap.bundle.min.js';
  document.head.appendChild(s);
})();
