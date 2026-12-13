// Configuração da API do Prumo.
// Depois de publicar o backend, substitua o endereço abaixo pela URL real da Vercel.
(function () {
  var PRODUCAO = 'https://SEU-BACKEND.vercel.app/api/v1';
  var local = ['localhost', '127.0.0.1'].indexOf(location.hostname) !== -1;
  var apiUrl = local ? 'http://localhost:3000/api/v1' : PRODUCAO;
  window.PRUMO_CONFIG = { API_URL: apiUrl.replace(/\/$/, '') };
})();
