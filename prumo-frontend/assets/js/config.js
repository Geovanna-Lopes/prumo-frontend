// Configuração da API do Prumo.
(function () {
  var PRODUCAO = 'https://prumo-backend-rose.vercel.app/api/v1';
  var local = ['localhost', '127.0.0.1'].indexOf(location.hostname) !== -1;
  var apiUrl = local ? 'http://localhost:3000/api/v1' : PRODUCAO;
  window.PRUMO_CONFIG = { API_URL: apiUrl.replace(/\/$/, '') };
})();
