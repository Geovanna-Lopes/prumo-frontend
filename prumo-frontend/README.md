# Prumo — Aplicação Web Progressiva (PWA)

## Descrição

O **Prumo** é um marketplace de serviços criado para conectar pessoas que precisam contratar um serviço a profissionais que podem realizá-lo. Este repositório contém a aplicação frontend, desenvolvida como uma **Progressive Web App (PWA)**, que consome a API REST do projeto.

A interface permite explorar serviços publicados, criar uma conta, autenticar-se e acompanhar as interações relacionadas às publicações. O backend está disponível no repositório [prumo-backend](https://github.com/Geovanna-Lopes/prumo-backend).

## Funcionalidades

- Exploração e pesquisa de serviços publicados.
- Cadastro e login de usuários.
- Publicação, consulta, edição, alteração de status e exclusão de serviços.
- Visualização e gerenciamento das próprias publicações.
- Conversas e troca de mensagens entre usuários.
- Envio e acompanhamento de propostas.
- Consulta e acompanhamento de contratos.
- Visualização de notificações.
- Gerenciamento das informações do perfil.
- Interface adaptável a diferentes tamanhos de tela.
- Recursos de PWA: manifesto, ícones, service worker, cache da estrutura principal e suporte à instalação em dispositivos compatíveis.
- Disponibilização de recursos básicos em modo offline; operações que dependem da API exigem conexão com a internet.

## Tecnologias utilizadas

- **HTML5** — estrutura das páginas.
- **CSS3** — estilos e responsividade.
- **JavaScript** — interações e comunicação com a API.
- **Fetch API** — requisições HTTP ao backend.
- **Web App Manifest** — metadados para instalação como PWA.
- **Service Worker** — cache e suporte básico ao uso offline.
- **Vercel** — hospedagem da aplicação.

## Pré-requisitos e instalação

### Pré-requisitos

- Navegador atualizado (Chrome, Edge, Firefox ou Safari).
- Node.js e npm para executar um servidor local simples.
- Git para clonar o repositório.
- API do Prumo em execução e acessível para utilizar as funcionalidades que dependem de dados.

### Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/Geovanna-Lopes/prumo-frontend.git
   cd prumo-frontend/prumo-frontend
   ```

2. Confirme a URL da API no arquivo `assets/js/config.js`. A configuração de produção já aponta para a API publicada. Para desenvolvimento local, a aplicação utiliza automaticamente `http://localhost:3000/api/v1` quando acessada por `localhost` ou `127.0.0.1`.

3. Se necessário, ajuste a origem autorizada no backend (`CORS_ORIGIN`) para corresponder ao endereço usado no servidor local.

Não é necessário instalar dependências de frontend para a versão atual, pois a aplicação utiliza HTML, CSS e JavaScript sem processo de compilação.

## Uso

A aplicação pode ser executada por meio de um servidor HTTP local. Na pasta do frontend, execute:

```bash
npx serve -l 5500 .
```

Em seguida, acesse:

```
http://localhost:5500
```

Certifique-se de que a API esteja em execução e configurada para aceitar a origem local. Também é possível utilizar uma extensão como Live Server no Visual Studio Code.

Na versão publicada, acesse o endereço de produção disponibilizado pela Vercel. Em navegadores e dispositivos compatíveis, a aplicação pode ser instalada pelo recurso de instalação do próprio navegador.

## Integração com a API

A URL base da API é definida em `assets/js/config.js`. As requisições são direcionadas ao backend do Prumo, que gerencia autenticação, regras de negócio e persistência dos dados.

As operações protegidas utilizam o token JWT retornado pelo login. Credenciais do banco de dados e o segredo JWT pertencem exclusivamente ao backend e não devem ser incluídos neste repositório.

## Estrutura do projeto

```
prumo-frontend/
├── assets/
│   ├── css/          # Folhas de estilo
│   ├── icons/        # Ícones da aplicação e da PWA
│   └── js/           # Configuração e lógica JavaScript
├── *.html            # Páginas da aplicação
├── manifest.webmanifest
├── sw.js             # Service Worker
├── vercel.json
└── README.md
```

## Contribuição

Sugestões e contribuições são bem-vindas. Para colaborar:

1. Crie um fork do repositório.
2. Crie uma branch para sua alteração.
3. Implemente a melhoria mantendo a identidade visual e os padrões existentes.
4. Teste a navegação e a integração com a API.
5. Envie um Pull Request com uma descrição objetiva das alterações.

Evite incluir dados pessoais, credenciais, tokens ou informações privadas nos commits.

## Autores

- **Equipe de desenvolvimento do Prumo** — projeto acadêmico.

> Antes da entrega final, substitua esta identificação pelos nomes completos dos integrantes responsáveis pelo projeto.
