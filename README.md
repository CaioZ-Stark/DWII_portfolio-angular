2026-DWII — Desenvolvimento Web II

Repositório desenvolvido para as atividades da disciplina Desenvolvimento Web II, utilizando Angular, TypeScript, HTML, CSS, PHP e MariaDB.

Professor: Prof. Dr. João Henrique Berssanette
Instituição: IFPR — Centro de Referência Ponta Grossa
Ano: 2026

👤 Estudante

Nome: Caio Mario Zachesky Junior
Turma: 3º ano — Técnico em Informática Integrado ao Ensino Médio
Ano: 2026

📚 Atividade 10 — Estrutura Inicial
📌 Descrição

Nesta atividade foi iniciada a estrutura do projeto de portfólio utilizando Angular.

O objetivo foi criar a base da aplicação e organizar os arquivos, componentes e páginas que seriam utilizados durante o desenvolvimento das próximas atividades.

📁 Estrutura do Repositório
Pasta	Conteúdo
portfolio-angular	Projeto principal desenvolvido com Angular
portfolio-angular/src/app	Componentes e páginas da aplicação
🔗 Como executar

Entre na pasta do projeto:

cd portfolio-angular

Instale as dependências:

npm install

Execute o projeto:

ng serve
💻 Versões utilizadas
Angular CLI       : 21.2.19
Node.js           : 24.14.0
Package Manager   : npm 11.9.0
Operating System  : linux x64

Para verificar as versões instaladas:

node -v
npm -v
ng version
📚 Atividade 12 — Integração com API
📌 Descrição do Projeto

Este projeto consiste no desenvolvimento de um portfólio pessoal utilizando Angular, desenvolvido durante a disciplina de Desenvolvimento Web II.

O projeto possui uma aplicação frontend desenvolvida em Angular e uma API desenvolvida em PHP, responsável por fornecer os dados armazenados no banco de dados MariaDB.

O portfólio apresenta informações pessoais, acadêmicas e profissionais, além de projetos desenvolvidos e um catálogo de tecnologias.

📁 Estrutura do Repositório
Pasta/Arquivo	Conteúdo
portfolio-angular	Arquivos principais do projeto Angular, incluindo configurações e dependências
portfolio-angular/src/app	Componentes e páginas da aplicação
portfolio-angular/src/app/home	Página inicial do portfólio
portfolio-angular/src/app/sobre	Página com informações pessoais, acadêmicas e profissionais
portfolio-angular/src/app/projetos	Página que exibe os projetos cadastrados e integrados ao banco de dados
portfolio-angular/src/app/contat	Página de contato do portfólio
portfolio-angular/src/app/catalogo	Página de catálogo de tecnologias
api	Arquivos responsáveis pelos endpoints da API
api/projetos.php	Endpoint responsável pelos dados dos projetos
api/tecnologias.php	Endpoint responsável pelos dados das tecnologias
conexao.php	Arquivo responsável pela conexão com o banco de dados
sql/setup.sql	Script para criação e configuração do banco de dados
🔌 API

A API do projeto foi desenvolvida em PHP e utiliza MariaDB para armazenar os dados.

Endpoints
Endpoint	Método	Descrição
/api/projetos.php	GET	Retorna os projetos publicados em formato JSON
/api/tecnologias.php	GET	Retorna as tecnologias cadastradas em formato JSON

Os endpoints utilizam:

Content-Type: application/json
📚 Atividade 13 — Consumo de API
📌 Descrição do Projeto

O projeto consiste no desenvolvimento de um portfólio pessoal utilizando Angular, desenvolvido durante a disciplina de Desenvolvimento Web II.

O portfólio apresenta informações pessoais, acadêmicas e profissionais, além de projetos desenvolvidos e um catálogo de tecnologias.

As páginas de Projetos e Catálogo consomem dados de uma API por meio de services do Angular. Os dados são obtidos do banco de dados e exibidos dinamicamente na aplicação.

📁 Estrutura do Projeto
Pasta/Arquivo	Conteúdo
portfolio-angular	Arquivos principais do projeto Angular
portfolio-angular/src/app	Componentes, páginas e services da aplicação
portfolio-angular/src/app/home	Página inicial do portfólio
portfolio-angular/src/app/sobre	Página com informações pessoais, acadêmicas e profissionais
portfolio-angular/src/app/projetos	Página que exibe os projetos obtidos pela API
portfolio-angular/src/app/catalogo	Página que exibe as tecnologias obtidas pela API
portfolio-angular/src/app/contat	Página de contato do portfólio
api	Endpoints responsáveis pelo fornecimento dos dados
sql	Scripts utilizados para configuração do banco de dados
🔌 Endpoints utilizados
Endpoint	Método	Função
/api/projetos.php	GET	Retorna os projetos para a tela de Projetos
/api/tecnologias.php	GET	Retorna as tecnologias para a tela de Catálogo

Os dados retornados pela API são utilizados pelos services do Angular e posteriormente exibidos pelos componentes das respectivas páginas.

🚀 Como executar o projeto
API

Com a API configurada, inicie o servidor PHP:

/usr/bin/php -S 0.0.0.0:8000

A API ficará disponível em:

http://localhost:8000
Angular

Entre na pasta do projeto:

cd portfolio-angular

Instale as dependências:

npm install

Execute o servidor Angular:

ng serve

A aplicação ficará disponível em:

http://localhost:4200
📚 Atividade 15 — Área de Gestão do Portfólio
🎯 Autoavaliação

Conceito pretendido: A

A atividade implementa uma área de gestão de projetos integrada à API PHP, utilizando operações CRUD, validação, tratamento de erros HTTP, controle de status, atualização da interface e preparação para diferentes situações de uso.

Além disso, o projeto possui formulário reativo na área de contato, tratamento dos erros retornados pelo backend, estados de envio e recursos de acessibilidade.

📌 Descrição do Projeto

O projeto consiste no desenvolvimento de um portfólio pessoal utilizando Angular, TypeScript, HTML e CSS, integrado a uma API em PHP e a um banco de dados MariaDB.

O sistema permite apresentar informações pessoais, projetos, catálogo de tecnologias e uma área de gestão para cadastrar, editar e excluir projetos.

O projeto também possui um sistema de login para controlar o acesso à área de gestão.

Durante o desenvolvimento foram trabalhados conceitos de:

Angular;
TypeScript;
componentes;
formulários reativos;
validação;
consumo de APIs REST;
operações HTTP;
PHP;
MariaDB;
persistência de dados;
CRUD;
autenticação;
gerenciamento de estado;
tratamento de erros.
💻 Versões utilizadas
Angular CLI       : 21.2.19
Node.js           : 24.14.0
Package Manager   : npm 11.9.0
Operating System  : linux x64
📂 Área de Gestão

A aplicação possui uma área de gestão acessível pela rota:

/gestao

A área permite realizar as principais operações de gerenciamento dos projetos:

cadastrar;
consultar;
editar;
excluir.

As operações são realizadas através da API PHP.

🔌 API de Projetos

O endpoint utilizado para o gerenciamento dos projetos é:

/api/projetos.php

As operações são diferenciadas de acordo com o método HTTP utilizado:

Método	Operação
GET	Consultar projetos
POST	Cadastrar projeto
PUT	Editar projeto
DELETE	Excluir projeto

A API utiliza consultas preparadas por meio de:

prepare()
execute()

Isso permite enviar os valores separadamente da estrutura da consulta SQL.

Justificativa do endpoint único

O mesmo endpoint é utilizado para as quatro operações porque cada ação possui uma finalidade relacionada ao mesmo recurso: projetos.

A diferenciação pelo método HTTP permite manter uma API organizada, utilizando GET, POST, PUT e DELETE de acordo com a operação realizada.

📊 Status dos Projetos

Os projetos possuem status para diferenciar conteúdos publicados daqueles que ainda estão em desenvolvimento.

Os principais estados utilizados são:

rascunho
publicado
arquivado

Na área pública, são apresentados os projetos publicados.

Na área de gestão, os projetos podem ser consultados para fins de administração, incluindo conteúdos que ainda estão em desenvolvimento.

A interface também apresenta o status de cada projeto na listagem.

🔄 Atualização após operações

Após cadastrar ou editar um projeto, a aplicação atualiza a lista sem a necessidade de recarregar manualmente a página.

O método carregar() é executado novamente após a operação para buscar os dados atualizados da API.

Na exclusão, o projeto removido é retirado da lista apresentada na interface.

🔁 Estratégias de atualização

Foram consideradas duas estratégias para atualizar a lista após uma operação:

Recarregar os dados pela API: executar novamente carregar() garante que a interface receba os dados atuais diretamente do banco de dados.

Atualizar somente o array local: altera apenas os dados já presentes no frontend, evitando uma nova requisição, mas exige que o código mantenha corretamente o estado local.

Neste projeto, o recarregamento pela API é utilizado após cadastro e edição para garantir a sincronização com os dados persistidos.

🛡️ Proteção contra envio duplicado

Durante o cadastro ou edição, o estado salvando é utilizado para indicar que uma requisição está em andamento.

O botão de salvar é desabilitado durante esse processo, evitando que um clique duplo provoque duas requisições consecutivas.

Após o término da operação, o estado é atualizado novamente e a interface volta a permitir novas ações.

⚠️ Tratamento de erros

A API possui tratamento para diferentes situações HTTP:

Código	Situação
201	Projeto criado
200	Operação realizada com sucesso
204	Operação concluída sem conteúdo de resposta
400	Requisição inválida
404	Projeto não encontrado
405	Método HTTP não permitido

A aplicação Angular também trata os estados de sucesso e erro para fornecer feedback ao usuário.

🌐 CORS e OPTIONS

A API possui configuração para permitir a comunicação entre o frontend Angular e o backend PHP.

São utilizados os seguintes cabeçalhos:

Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type

A API também trata requisições OPTIONS, utilizadas no processo de CORS.

A resposta para esse método é:

204 No Content

O cabeçalho Access-Control-Allow-Methods informa os métodos HTTP permitidos pelo endpoint.

📬 Formulário de Contato

A página de contato utiliza Reactive Forms do Angular.

O formulário possui os campos:

Nome;
E-mail;
Mensagem.

Cada campo possui validações específicas.

🧩 Formulário reativo

Arquivo:

portfolio-angular/src/app/contat/contat.ts

O formulário é criado utilizando FormBuilder e possui validações com:

Validators.required
Validators.minLength
Validators.email
⚠️ Erros por campo

Arquivo:

portfolio-angular/src/app/contat/contat.html

As mensagens de erro são exibidas quando o campo está inválido e já foi tocado pelo usuário.

Os campos também recebem destaque visual quando estão inválidos.

♿ Acessibilidade

Os campos possuem associação entre <label> e <input>/<textarea> utilizando for e id.

Exemplo:

<label for="nome">Nome</label>

<input
    id="nome"
    type="text"
    formControlName="nome"
>

Isso melhora a identificação dos campos e facilita a utilização do formulário.

📡 Envio do formulário

Arquivo:

portfolio-angular/src/app/contat.service.ts

O service é responsável pela comunicação com a API.

O método enviar() realiza uma requisição POST utilizando HttpClient.

Arquivo:

portfolio-angular/src/app/contat/contat.ts

O componente utiliza subscribe() para tratar os resultados da requisição através dos callbacks next e error.

🔴 Tratamento dos erros do backend

Quando a API retorna uma resposta de erro contendo uma lista de mensagens, o componente utiliza:

err.error?.erros

As mensagens retornadas pelo backend são então apresentadas ao usuário.

Caso a resposta não possua uma lista de erros válida, é apresentada uma mensagem genérica informando que o envio não foi realizado.

⏳ Estado de envio

Durante o envio do formulário, a variável:

enviando

é utilizada para controlar o estado da operação.

Enquanto a requisição está sendo processada, o botão apresenta:

Enviando...

e permanece desabilitado.

Isso evita novos envios enquanto a requisição anterior ainda está em andamento.

✅ Sucesso e limpeza do formulário

Após o envio realizado com sucesso, a aplicação:

apresenta a mensagem retornada pela API;
limpa os campos do formulário;
encerra o estado de envio.

O formulário é limpo através de:

this.form.reset();
🔐 Login

O projeto também possui uma área de login para controlar o acesso à área de gestão.

A autenticação é realizada através da API PHP e utiliza recursos de:

sessão;
verificação de senha;
controle de acesso à área administrativa.

A área de gestão é destinada às operações de administração dos projetos.

🧪 Testes da API
📋 Consultar projetos publicados
curl -i http://localhost:8000/api/projetos.php
📋 Consultar todos os projetos
curl -i "http://localhost:8000/api/projetos.php?todos=1"

A opção todos permite consultar os projetos necessários para a área de gestão, incluindo os que não estão publicados.

🌐 Testar OPTIONS
curl -i -X OPTIONS http://localhost:8000/api/projetos.php

Resposta esperada:

HTTP/1.1 204 No Content
❌ Testar erro 400

O teste envia uma requisição POST sem os dados obrigatórios:

curl -i -X POST http://localhost:8000/api/projetos.php \
-H "Content-Type: application/json" \
-d "{}"

Resultado:

HTTP/1.1 400 Bad Request
❌ Testar erro 404

Para testar um projeto que não existe:

curl -i "http://localhost:8000/api/projetos.php?id=999999"

Resultado:

HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8

{"erro":"Projeto nao encontrado"}
❌ Testar erro 405

Para testar um método HTTP que não é permitido:

curl -i -X PATCH http://localhost:8000/api/projetos.php

Resultado:

HTTP/1.1 405 Method Not Allowed
Content-Type: application/json; charset=utf-8

{"erro":"Metodo nao permitido"}
🗂️ Estrutura geral do projeto
2026-DWII/
│
├── portfolio-angular/
│   └── src/
│       └── app/
│           ├── home/
│           ├── sobre/
│           ├── projetos/
│           ├── contat/
│           ├── catalogo/
│           ├── gestao/
│           └── login/
│
├── api/
│   ├── projetos.php
│   ├── tecnologias.php
│   ├── login.php
│   └── contato.php
│
├── sql/
│   └── setup.sql
│
└── conexao.php
🚀 Tecnologias utilizadas
Tecnologia	Utilização
Angular	Desenvolvimento do frontend
TypeScript	Lógica da aplicação
HTML	Estrutura das páginas
CSS	Estilização e responsividade
Angular Material	Componentes de interface
PHP	Desenvolvimento da API
MariaDB	Banco de dados
REST	Comunicação entre frontend e backend
HTTP	Comunicação e operações da API
📌 Considerações finais

O projeto foi desenvolvido de forma incremental durante as atividades da disciplina de Desenvolvimento Web II.

A aplicação evoluiu de uma estrutura inicial em Angular para um sistema integrado contendo:

Angular;
TypeScript;
HTML;
CSS;
Angular Material;
PHP;
MariaDB;
API REST;
formulários reativos;
validação;
CRUD;
autenticação;
área de gestão;
tratamento de erros;
consumo de dados dinâmicos;
controle de status dos projetos.

O desenvolvimento permitiu integrar conhecimentos de frontend, backend, banco de dados e comunicação entre aplicações, formando uma aplicação web completa.

🔗 Repositório

GitHub — 2026-DWII

https://github.com/CaioZ-Stark/2026-DWII

👨‍💻 Autor

Caio Mario Zachesky Junior

3º ano — Técnico em Informática Integrado ao Ensino Médio

IFPR — Centro de Referência Ponta Grossa

2026

👨‍🏫 Professor

Prof. Dr. João Henrique Berssanette

Disciplina: Desenvolvimento Web II

E-mail: joao.berssanette@ifpr.edu.br

API em Node  (Aula 21)

Uma segunda versão da API, em JavaScript, na pasta `api-node/`.
O contrato de `Get /api/projetos` e o mesmo do `api/projetos.php`.
O contrato de `Post /api/login` e o mesmo do `api/login.php`.
O contrato de `Get /api/tecnologias` e o mesmo do `api/tecnologias`.
Como rodar: cd api-node npm install node server.js 
A API sobe em http://localhost:3000. Teste com:

curl -i http://localhost:3000/api/projetos
curl -i http://localhost:3000/api/login
curl -i http://localhost:3000/api/tecnologias

Aula 22: a API le do Banco

Antes de subir a API, o MariaDB precisa estar de pe:

sudo service mariadb start
cd api-node
node server.js

Rotas que leem do `dwii_db`
curl -i http://localhost:3000/api/projetos
curl -i http://localhost:3000/api/projetos/5
curl -i http://localhost:3000/api/tecnologias

Aula 23: a API cria, altera e apaga
A API em uso e a de `api-node/`. Os arquivos `api/*php` e `conexao.php` ficam no repositorio como historica do 2° trimestre.
curl -i -X POST http://localhost:3000/api/projetos
curl -i -X PUT http://localhost:3000/api/projetos/15 -H " Content-Type: application/json" -d '{"nome":"Projeto de teste", "ano":2026}'
curl -i -X DELETE http://localhost:3000/api/projetos/15 -H " Content-Type: application/json" -d '{"nome":"Projeto de teste (editado)", "ano":2026}'

### Aula 24: a tranca
As rotas de escrita exigem um token JWT no cabeçalho
Authorization: Bearer <token>. O login confere a senha com o hash
guardado (bcryptjs) e gera um token válido por 1 hora, tempo curto o
bastante para limitar o uso de um token exposto sem exigir login a cada
requisição. O middleware autenticar verifica o token nas rotas protegidas.

Proteção do SEGREDO
O SEGREDO assina e verifica os tokens. Se for publicado, qualquer pessoa
pode forjar tokens. O valor fixo no server.js é só didático; em produção
deve vir de variável de ambiente, fora do controle de versão.

Como rodar do zero
sudo service mariadb start
mysql -u root -p < sql/setup.sql
mysql -u root -p < sql/usuarios.sql
cd api-node
npm install
node criar-usuario.js seu@email.com '<senha>'
node server.js
A API sobe em http://localhost:3000. O criar-usuario.js grava só o hash
da senha na tabela usuarios_final.

Tabela de rotas
| Rota | Verbo HTTP | Precisa de token? | Comportamento |
|---|---|---|---|
| `/api/login` | POST | Não | Autentica o usuário e retorna um JWT. |
| `/api/projetos` | GET | Não | Lista apenas projetos publicados. |
| `/api/projetos/todos` | GET | Sim | Lista todos os projetos, incluindo rascunhos. |
| `/api/projetos/:id` | GET | Não | Consulta um projeto publicado pelo ID. |
| `/api/projetos` | POST | Sim | Cadastra um projeto. |
| `/api/projetos/:id` | PUT | Sim | Altera um projeto. |
| `/api/projetos/:id` | DELETE | Sim | Exclui um projeto. |
| `/api/tecnologias` | GET | Não | Lista tecnologias ativas. |
| `/api/tecnologias/:id` | GET | Não | Consulta uma tecnologia ativa pelo ID. |
| `/api/tecnologias` | POST | Sim | Cadastra uma tecnologia. |
| `/api/tecnologias/:id` | PUT | Sim | Altera uma tecnologia. |
| `/api/tecnologias/:id` | DELETE | Sim | Exclui uma tecnologia. |

Testes com curl
IDs e tokens variam conforme o banco. Use <senha> só no terminal.

1. Login correto
curl -i -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"caiozachekymj@email.com","senha":"<senha>"}'
Resposta: 200 OK, {"token":"<token-gerado-pela-api>"}
export TOKEN='<cole-aqui-o-token-retornado>'

2. Login incorreto (mesmo comando, senha errada)
Resposta: 401 Unauthorized.
{"erro":"Email ou senha invalidos, verifique suas credenciais "}
A mensagem é igual para email inexistente e senha errada, para não
revelar quais emails estão cadastrados.

3. POST sem token
curl -i -X POST http://localhost:3000/api/projetos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Projeto de teste","ano":2026}'
Resposta: 401 Unauthorized.
{"erro":"Acesso negado: informe um token de autenticação válido."}

4. POST com token
curl -i -X POST http://localhost:3000/api/projetos \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Projeto com token","ano":2026}'
Resposta: 201 Created, {"id":20}

5. PUT com token (troque 1 por um ID existente)
curl -i -X PUT http://localhost:3000/api/projetos/1 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Projeto atualizado","ano":2026}'
Resposta: 200 OK, {"mensagem":"Projeto atualizado"}

6. PUT de projeto inexistente (mesmo comando com o ID 999999)
Resposta: 404 Not Found, {"erro":"Projeto nao encontrado"}

7. DELETE sem token
curl -i -X DELETE http://localhost:3000/api/projetos/1
Resposta: 401 Unauthorized (mesma mensagem do teste 3).

8. GET de todos os projetos sem token
curl -i http://localhost:3000/api/projetos/todos
Resposta: 401 Unauthorized (mesma mensagem do teste 3).

9. GET de todos os projetos com token
curl -i http://localhost:3000/api/projetos/todos \
  -H "Authorization: Bearer $TOKEN"
Resposta: 200 OK, com todos os projetos, inclusive rascunhos (ex.: id 6,
"Jogo da Velha (em construcao)"). A rota pública GET /api/projetos
retorna só os publicados.

10. DELETE com token (ID do teste 4)
curl -i -X DELETE http://localhost:3000/api/projetos/20 \
  -H "Authorization: Bearer $TOKEN"
Resposta: 204 No Content, sem corpo.

O que esta API ainda não faz
- Não controla permissões por perfil: qualquer token válido acessa as
  rotas de escrita.
- Não revoga tokens nem tem logout: o token vale até expirar, salvo se o
  segredo for alterado.
  

### Aula 26: estado, lista e formulario

Os projetos sairam do `App.jsx` e moram em `src/projetos.js`. A tela os desenha com `map`.
O formulario de contato(`src/Contato.jsx`) guarda o que a pessoa digita no estado, com `useState`.
Ele ainda nao envia nada: avisa e limpa os campos. O envio de verdade chega com a API.

### Aula 27: os projetos vêm da API

📌 **Descrição**

Nesta aula, o frontend passou a buscar os projetos e o catálogo de tecnologias diretamente da API desenvolvida em Node.js, utilizando `fetch()` para realizar as requisições HTTP.

O endereço da API fica centralizado no arquivo `src/api.js`, facilitando a configuração da comunicação entre o frontend e o backend.

Os dados são carregados dinamicamente e armazenados em estados do React, utilizando `useState`. O `useEffect` é responsável por iniciar as buscas quando o componente é carregado.

🔌 **Consumo da API**

São utilizados dois endpoints:

| Endpoint | Método | Função |
|---|---|---|
| `/api/projetos` | GET | Retorna os projetos publicados. |
| `/api/tecnologias` | GET | Retorna as tecnologias cadastradas. |

As requisições são realizadas utilizando `fetch()`.

📂**Organização do código**

| Arquivo | Responsabilidade |
|---|---|
| `src/api.js` | Armazena o endereço da API. |
| `src/App.jsx` | Controla os estados, realiza as requisições e organiza a tela. |
| `src/CardProjeto.jsx` | Componente responsável pela apresentação dos projetos. |
| `src/Catalogo.jsx` | Componente responsável pela apresentação do catálogo de tecnologias. |

🔄 **Carregamento dos dados**

O React utiliza `useState` para armazenar as informações recebidas da API:

- `projetos`: armazena os projetos retornados pela API.
- `catalogo`: armazena as tecnologias retornadas pela API.
- `carregando`: controla a exibição do estado de carregamento.
- `erro`: armazena mensagens de erro durante as requisições.

O `useEffect` executa a função de carregamento uma única vez, quando o componente é montado.

**Promise.all()**

As buscas dos projetos e das tecnologias são iniciadas em conjunto por meio de `Promise.all()`, permitindo que as duas requisições sejam executadas concorrentemente.

Após a conclusão das duas operações, o estado de carregamento é encerrado utilizando `finally`.

⚠️ **Tratamento de erros**

As funções de busca utilizam `try/catch` para tratar possíveis falhas nas requisições.

Também é verificado o status da resposta HTTP por meio de `response.ok`. Caso a API retorne uma resposta de erro, uma exceção é lançada e a mensagem correspondente é armazenada no estado `erro`.

🗄️ **Inicialização do backend**

Para que o frontend consiga receber os dados, o MariaDB e a API em Node precisam estar em execução.

Inicie o MariaDB:

```bash
sudo service mariadb start
```

Entre na pasta da API:

```bash
cd api-node
```

Inicie o servidor:

```bash
node server.js
```

A API ficará disponível na porta `3000`.

🌐 **Testes dos endpoints**

Para verificar se a API está fornecendo os dados corretamente, podem ser utilizados os seguintes comandos:

```bash
curl -i http://localhost:3000/api/projetos
```

```bash
curl -i http://localhost:3000/api/tecnologias
```

✅ **Resultado esperado**

Com o backend em execução, o frontend busca os dados na API e apresenta os projetos e o catálogo de tecnologias na página do portfólio.

Dessa forma, as informações deixam de depender de listas estáticas no frontend e passam a ser obtidas dinamicamente do banco de dados por meio da API em Node.js.

### Aula 28: rotas, login e cadastro

📌 **Descrição**

Nesta aula, o frontend passou a utilizar React Router para controlar a navegação entre as páginas da aplicação.

A aplicação possui três rotas, permitindo acessar suas diferentes telas sem recarregar completamente a página.

O menu utiliza o componente `Link` do React Router para realizar a navegação.

### 🌐 Rotas da aplicação

| Rota | Função |
|---|---|
| `/` | Página inicial do portfólio. |
| `/gestao` | Área de gerenciamento dos projetos. |
| [Terceira rota] | [Descrição da tela correspondente]. |

### 🔐 Login e autenticação

A área de Gestão possui um formulário de login integrado à API Node.

O login é realizado através do endpoint:

`POST /api/login`

O frontend envia o e-mail e a senha do usuário. Caso as credenciais estejam corretas, a API retorna um token JWT.

Quando ocorre algum erro, a mensagem retornada pela API é apresentada na interface.

### 🔑 Armazenamento do token

Após o login, o token recebido é armazenado no `localStorage` do navegador.

Ao acessar a área de Gestão, a aplicação verifica se já existe um token armazenado, permitindo recuperar a autenticação durante a navegação e após atualizar a página, enquanto o token estiver válido.

O botão **Sair** remove o token armazenado no navegador e encerra o acesso à área de Gestão no frontend.

### 🔒 Cadastro de projetos

O formulário de cadastro está integrado ao endpoint:

`POST /api/projetos`

A requisição envia os dados do projeto em formato JSON e utiliza o token JWT no cabeçalho:

```http
Authorization: Bearer <token>
```

Os cinco campos enviados são:

- `nome`;
- `descricao`;
- `tecnologias`;
- `ano`;
- `link_github`.

Também é possível selecionar o status do projeto:

- `publicado`;
- `rascunho`;
- `arquivado`.

Após o cadastro, a aplicação apresenta uma mensagem de confirmação e atualiza a listagem de projetos.

---

## 🏆 Conceito B — Gestão de projetos e catálogo

### 📋 Listagem de projetos na Gestão

A área de Gestão apresenta todos os projetos cadastrados por meio do endpoint:

`GET /api/projetos/todos`

Essa rota exige autenticação e utiliza o token JWT no cabeçalho `Authorization`.

Os projetos recebidos são armazenados no estado do React e apresentados utilizando `map()`, com uma propriedade `key` para identificar cada elemento.

Diferentemente da página inicial, a Gestão também apresenta projetos com status de rascunho e arquivado.

### 🗑️ Exclusão de projetos

Cada projeto apresentado na Gestão possui um botão **Excluir**.

Ao clicar no botão, a aplicação solicita confirmação e envia uma requisição:

`DELETE /api/projetos/:id`

A requisição utiliza o token JWT para autenticação.

Após a exclusão realizada com sucesso pela API, o projeto é removido do estado local utilizando `filter()`.

Dessa forma, a listagem é atualizada automaticamente, sem precisar recarregar a página.

Caso a API retorne um erro, a mensagem correspondente é apresentada na interface.

### 🧩 Catálogo de tecnologias

O catálogo utiliza o endpoint:

`GET /api/tecnologias`

A aplicação apresenta as tecnologias recebidas dinamicamente da API.

Assim como na listagem de projetos, o catálogo possui os seguintes controles:

- Estado de carregamento;
- Tratamento de erros;
- Verificação da resposta HTTP por meio de `response.ok`.

Esses recursos permitem informar ao usuário quando os dados estão sendo carregados ou quando ocorre algum problema na comunicação com a API.

### 🔄 Atualização após operações

Após cadastrar um projeto, a função responsável por buscar os projetos é executada novamente, atualizando os dados apresentados na Gestão.

Na exclusão, o estado local é atualizado com `filter()`, retirando o projeto excluído sem realizar uma nova requisição de listagem.

### 📊 Tabela de telas e requisições da API

| Tela | Pedido à API | Precisa de token? |
|---|---|---|
| Início — Projetos | `GET /api/projetos` | Não |
| Início — Catálogo | `GET /api/tecnologias` | Não |
| Gestão — Login | `POST /api/login` | Não |
| Gestão — Listagem de projetos | `GET /api/projetos/todos` | Sim |
| Gestão — Cadastro de projetos | `POST /api/projetos` | Sim |
| Gestão — Exclusão de projetos | `DELETE /api/projetos/:id` | Sim |

### ⚠️ O que este frontend ainda não faz

Apesar das funcionalidades implementadas, existem algumas limitações:

**1. Edição de projetos**

A API possui o endpoint `PUT /api/projetos/:id`, mas o frontend ainda não possui uma funcionalidade para editar os projetos cadastrados.

**2. Gerenciamento de tecnologias**

O frontend apresenta o catálogo de tecnologias, mas ainda não possui uma área de Gestão para cadastrar, editar ou excluir tecnologias.

---

## 🚀 Como executar o projeto do zero

Para executar a aplicação, é necessário iniciar três serviços: MariaDB, API Node e frontend React.

### 1. Banco de dados — MariaDB

Inicie o serviço:

```bash
sudo service mariadb start
```

Na primeira configuração do banco, execute os scripts SQL a partir da pasta principal do repositório:

```bash
mysql -u root -p < sql/setup.sql
mysql -u root -p < sql/usuarios.sql
```

Esses scripts configuram o banco e as tabelas necessárias.

### 2. Backend — API Node

Em outro terminal, entre na pasta da API:

```bash
cd api-node
```

Instale as dependências:

```bash
npm install
```

Caso ainda não exista um usuário cadastrado, crie um:

```bash
node criar-usuario.js seu@email.com '<senha>'
```

Inicie o servidor:

```bash
node server.js
```

A API ficará disponível em:

`http://localhost:3000`

### 3. Frontend — React

Em um terceiro terminal, entre na pasta do frontend, onde está localizado o `package.json`.

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev -- --host 0.0.0.0
```

O frontend ficará disponível no endereço informado pelo Vite, normalmente:

`http://localhost:5173`

**Importante:** os três serviços precisam estar em execução para que a aplicação funcione corretamente.

## 🚀 Aula 29 — Publicação e evolução do Portfólio

Nesta etapa, o frontend React foi preparado para publicação no GitHub Pages, com recursos para continuar apresentando os dados mesmo quando a API estiver indisponível.

O projeto utiliza o Vite para gerar a versão de produção e publica os arquivos estáticos por meio da pasta `docs/` do repositório.

### 🌐 Publicação no GitHub Pages

**Endereço do site:**

https://CaioZ-Stark.github.io/DWII_portfolio-angular/

O frontend é publicado pelo GitHub Pages, utilizando a pasta `docs/` localizada na raiz do repositório.

A configuração de publicação utiliza o nome do repositório como caminho base:

`/DWII_portfolio-angular/`

O React Router utiliza `basename={import.meta.env.BASE_URL}` para reconhecer esse caminho e permitir a navegação correta entre as páginas.

### 📍 Organização dos arquivos

| Arquivo ou pasta | Responsabilidade |
|---|---|
| `portfolio-react/index.html` | Documento HTML principal, idioma, título, descrição e favicon |
| `portfolio-react/src/main.jsx` | Inicialização do React e configuração do BrowserRouter |
| `portfolio-react/src/App.jsx` | Configuração das rotas da aplicação |
| `portfolio-react/src/Cabecalho.jsx` | Menu de navegação com React Router e Link |
| `portfolio-react/src/Inicio.jsx` | Apresentação dos projetos e contato |
| `portfolio-react/src/Gestao.jsx` | Login e gerenciamento dos projetos |
| `portfolio-react/src/NaoEncontrada.jsx` | Página apresentada para endereços inexistentes |
| `portfolio-react/src/api.js` | Leitura do endereço da API por variável de ambiente |
| `portfolio-react/public/projetos.json` | Cópia de reserva dos projetos |
| `portfolio-react/public/tecnologias.json` | Cópia de reserva das tecnologias |
| `docs/` | Arquivos gerados para publicação no GitHub Pages |

### 🧭 Rotas da aplicação

O frontend possui três configurações de rota:

| Rota | Função |
|---|---|
| `/` | Página inicial do portfólio |
| `/gestao` | Área de gerenciamento dos projetos |
| `*` | Página personalizada para endereços não encontrados |

A navegação é realizada pelo React Router, utilizando o componente `Link`.

A configuração também permite acessar diretamente a página de Gestão pelo endereço publicado, sem precisar passar primeiro pela página inicial.

### 🎨 Personalização do HTML

O arquivo `index.html` foi personalizado para melhorar a identificação e apresentação do site.

Foram configurados:

- Idioma do documento: `pt-BR`;
- Título personalizado: `Portfólio | Caio`;
- Meta description com a descrição do portfólio;
- Favicon personalizado em formato SVG.

Essas configurações fazem parte da versão de produção e são incluídas durante a publicação.

### ⚙️ Configuração da API

O endereço da API é definido por uma variável de ambiente, evitando deixar a URL diretamente no código do frontend.

Arquivo `portfolio-react/.env`:

```env
VITE_API_URL=https://endereco-publico-da-api
```

Arquivo `portfolio-react/src/api.js`:

```javascript
const API = import.meta.env.VITE_API_URL;

export default API;
```

O Vite disponibiliza essa variável ao frontend durante o processo de build.

A API utilizada no desenvolvimento é executada separadamente do GitHub Pages.

### 📦 Processo de publicação

O script `publicar`, configurado no `package.json` do frontend, executa o build de produção e direciona os arquivos para a pasta `docs`.

Para gerar uma nova versão do site:

Entre na pasta do frontend:

```bash
cd portfolio-react
```

Execute o comando:

```bash
npm run publicar
```

Volte para a raiz do repositório:

```bash
cd ..
```

Adicione os arquivos atualizados:

```bash
git add docs portfolio-react README.md
```

Crie um commit:

```bash
git commit -m "Atualiza publicação do portfólio React"
```

Envie as alterações:

```bash
git push origin main
```

A pasta `docs/` contém o `index.html`, os arquivos de recursos e o `404.html`, utilizado pelo GitHub Pages para encaminhar a aplicação às suas rotas do React Router.

### ✅ Verificações antes da apresentação

Antes de apresentar o portfólio, é importante:

1. Iniciar o MariaDB.
2. Iniciar a API Node.
3. Conferir se a porta 3000 está acessível publicamente.
4. Verificar se o endereço da API está configurado corretamente no `.env`.
5. Conferir se a página inicial está abrindo.
6. Testar o acesso direto à rota `/gestao`.
7. Testar um endereço inexistente.
8. Verificar o título, o idioma e o favicon.
9. Executar novamente o build e publicar a pasta `docs/` após alterações no frontend.

---

## 🏆 Conceito B — Portfólio com cópias de reserva

### 📌 Descrição

Nesta etapa, o frontend passou a possuir cópias de reserva dos projetos e das tecnologias, permitindo que as informações continuem disponíveis mesmo quando a API não responde.

Os arquivos JSON são armazenados na pasta `public/` do frontend e copiados automaticamente para a versão de produção durante o build do Vite.

### 📁 Arquivos de reserva

| Arquivo | Conteúdo |
|---|---|
| `public/projetos.json` | Cópia dos projetos publicados |
| `public/tecnologias.json` | Cópia das tecnologias cadastradas |

### 🔄 Funcionamento da cópia de reserva

Na página inicial, a aplicação tenta obter os projetos diretamente da API por meio de:

`GET /api/projetos`

Caso a requisição falhe ou retorne uma resposta HTTP de erro, o frontend busca os dados em `projetos.json`.

Quando a cópia de reserva é utilizada, a interface apresenta um aviso informando que os dados exibidos não foram obtidos diretamente da API.

Esse comportamento permite manter a visualização dos projetos mesmo quando o backend está indisponível.

### 📊 Funcionamento com a API e sem a API

| Tela | Com a API disponível | Com a API indisponível |
|---|---|---|
| Início — Projetos | Exibe os projetos atuais do banco de dados | Exibe `projetos.json` e informa que é uma cópia |
| Catálogo | Exibe as tecnologias atuais do banco de dados | Exibe a cópia `tecnologias.json` e apresenta um aviso |
| Gestão | Permite login, consultar, cadastrar e excluir projetos | Apresenta uma mensagem de indisponibilidade e não permite operações administrativas |

### 🌐 Variáveis de ambiente

A URL da API é configurada por meio da variável `VITE_API_URL`, utilizada pelo arquivo `api.js`.

Dessa forma, o endereço do backend pode ser alterado sem precisar modificar as funções de busca dos componentes.

---

## 🏆 Conceito A — Acabamento e disponibilidade do Portfólio

### 🧩 Cópia de reserva do catálogo

Além dos projetos, o catálogo de tecnologias também possui uma cópia de reserva.

A aplicação tenta primeiro consultar:

`GET /api/tecnologias`

Quando a API não responde, o componente `CardCatalogo` busca os dados em:

`tecnologias.json`

O catálogo possui controle dos estados de carregamento, erro e utilização da cópia de reserva.

Quando os dados são carregados do arquivo JSON, a interface apresenta um aviso indicando que está utilizando uma cópia das tecnologias.

Caso tanto a API quanto o arquivo de reserva estejam indisponíveis, uma mensagem de erro é apresentada ao visitante.

### ⚠️ Tratamento de falhas na Gestão

A área de Gestão depende da API para realizar a autenticação e as operações administrativas.

Quando não é possível estabelecer conexão com o servidor, a aplicação apresenta mensagens próprias, informando que a Gestão está temporariamente indisponível.

Dessa forma, o usuário recebe uma explicação compreensível em vez de mensagens técnicas do navegador, como `Failed to fetch`.

Os erros retornados pela API também são apresentados na interface, permitindo identificar situações como credenciais inválidas ou falhas nas operações.

### 🔄 Atualização dos dados e necessidade de publicação

Os projetos novos aparecem no portfólio sem precisar gerar uma nova publicação do frontend porque são cadastrados no banco de dados e buscados diretamente pela API quando a página é carregada.

As alterações realizadas no banco de dados ficam disponíveis nas próximas consultas à API.

Já as alterações no CSS exigem uma nova publicação, pois os estilos fazem parte dos arquivos compilados pelo Vite durante o build.

O mesmo procedimento é necessário para alterações no HTML, nos componentes React e nos arquivos JSON de reserva, pois são recursos estáticos incluídos na versão publicada.

### ⚠️ Limitações atuais do frontend

Apesar das funcionalidades implementadas, algumas operações ainda não estão disponíveis pela interface:

**1. Edição de projetos**

A API possui o endpoint `PUT /api/projetos/:id`, mas o frontend ainda não possui um formulário ou botão para editar os projetos cadastrados.

**2. Gerenciamento de tecnologias**

O catálogo permite consultar e apresentar as tecnologias, incluindo a utilização da cópia de reserva. Entretanto, o frontend ainda não possui uma área administrativa para cadastrar, editar ou excluir tecnologias, embora a API disponibilize essas operações.

---

## 📌 Considerações finais — Publicação e disponibilidade

O frontend passou a utilizar o GitHub Pages para disponibilizar o portfólio, mantendo a API Node e o banco MariaDB como serviços independentes.

A utilização de cópias de reserva permite que os visitantes continuem consultando os projetos e as tecnologias mesmo durante a indisponibilidade do backend.

Também foram aplicados recursos de navegação, personalização do documento HTML, tratamento de falhas e organização das configurações de publicação.

Essas melhorias ampliaram a disponibilidade e a organização do portfólio, aproximando o projeto de uma aplicação web preparada para publicação e utilização por outros usuários.

---


 ## 📝 Histórico de commits

- `Aula 21: API do Portfólio em Node, GET /api/projetos com cors, Post /api/login`
- `Aula 22: API em Node lê projetos e catálogo do MariaDB com mysql2`
- `Tecnologias funcionando com node`
- `Aula 23: API em Node cria, altera e apaga projetos com POST, PUT e DELETE`
- `Aula 24: API em Node com login, token JWT e middleware autenticar nas rotas de escrita`
- `Aula 24: Todo atualizado com todas as obrigações para o conceito A, com tecnologias; projetos e README correto`
- `Aula 25: B`
