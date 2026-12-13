# Prumo PWA — Parte 02

Progressive Web App do marketplace Prumo. Frontend independente (HTML, CSS e JavaScript) que consome a API da Parte 01.

## O que já existe

- Cadastro e login com JWT.
- Telas de exploração, publicação, minhas publicações, conversas, contratos, notificações, perfil e modo offline.
- Operações de criação, consulta, edição e exclusão de publicações; operações específicas de propostas, contratos, pagamentos, avaliações, mensagens e notificações.
- `manifest.webmanifest`, ícones, service worker, cache do app shell, tela offline e instalação em dispositivos compatíveis.

## Configurar a API

Edite `assets/js/config.js` e substitua:

```js
var PRODUCAO = 'https://SEU-BACKEND.vercel.app/api/v1';
```

pela URL real da API publicada na Vercel, mantendo `/api/v1` no final. Exemplo ilustrativo:

```js
var PRODUCAO = 'https://prumo-backend.vercel.app/api/v1';
```

Use o endereço real atribuído à sua implantação; o exemplo acima pode já estar ocupado por outro projeto.

Em `localhost` ou `127.0.0.1`, o frontend usa automaticamente `http://localhost:3000/api/v1`.

## Executar localmente

1. Inicie primeiro a API na porta 3000, com o Neon configurado no backend.
2. Abra esta pasta no VS Code e inicie o Live Server na porta 5500, ou use:

   ```powershell
   npx serve -l 5500 .
   ```

3. No `.env` do backend, mantenha `CORS_ORIGIN=http://localhost:5500,http://127.0.0.1:5500`.
4. Acesse `http://localhost:5500`.

## Publicar na Vercel

1. Crie um repositório GitHub vazio chamado `prumo-frontend`.
2. Envie o conteúdo desta pasta para a raiz do repositório.
3. Na Vercel, selecione **Add New → Project** e importe `prumo-frontend`.
4. Framework Preset: **Other**; Root Directory: `./`; Build Command: deixe vazio; Output Directory: deixe o padrão/raiz (`.` se a tela solicitar).
5. Publique.
6. Copie a URL pública que a Vercel atribuiu e cadastre-a no backend em `CORS_ORIGIN`.
7. Faça Redeploy do backend para aplicar o CORS.

## Testar a PWA

- Acesse o site por HTTPS (a Vercel já fornece HTTPS).
- No Chrome/Edge, abra DevTools → Application e confira Manifest e Service Workers.
- No Android/Chrome, use o menu do navegador para instalar o app. No iPhone/Safari, use Compartilhar → Adicionar à Tela de Início.
- Teste abrir o app após a primeira visita sem conexão. As telas estáticas podem abrir pelo cache; operações que dependem da API precisam de internet.
- Ao alterar arquivos do app shell, atualize a constante `VERSION` em `sw.js` para invalidar o cache antigo.

## Observação de segurança

O token de autenticação é mantido no `localStorage` nesta versão. Proteja a conta e evite utilizar o app em dispositivos compartilhados. Não coloque credenciais do Neon ou segredos JWT no frontend.
