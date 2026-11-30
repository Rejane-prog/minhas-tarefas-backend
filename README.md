# Minhas Tarefas - Backend

API REST para gerenciamento de tarefas, desenvolvida como atividade acadêmica de um projeto full stack. O backend permite cadastrar, listar, consultar, atualizar e excluir tarefas por meio de endpoints HTTP.

## Objetivo do projeto

Oferecer a API do aplicativo **Minhas Tarefas**, aplicando uma organização em camadas (**Model**, **Controller** e **Routes**) e boas práticas como:

- conexão com o MongoDB por meio de variável de ambiente;
- validação do título obrigatório;
- respostas com códigos HTTP adequados;
- tratamento de IDs inválidos e de registros não encontrados;
- tratamento centralizado de erros;
- separação entre configuração, modelo, controle e rotas.

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| [Node.js](https://nodejs.org/) | Ambiente de execução JavaScript |
| [Express](https://expressjs.com/) | Criação do servidor e das rotas HTTP |
| [MongoDB](https://www.mongodb.com/) | Banco de dados NoSQL |
| [Mongoose](https://mongoosejs.com/) | Modelagem dos dados e conexão com o MongoDB |
| [dotenv](https://www.npmjs.com/package/dotenv) | Leitura das variáveis de ambiente |
| [cors](https://www.npmjs.com/package/cors) | Liberação de requisições entre origens |
| [nodemon](https://www.npmjs.com/package/nodemon) | Reinício automático do servidor em desenvolvimento |

## Funcionalidades

- Cadastro de tarefas;
- listagem de todas as tarefas;
- consulta de uma tarefa pelo ID;
- atualização parcial ou total dos dados de uma tarefa;
- exclusão de tarefas;
- validação de título obrigatório;
- validação de tipos dos campos;
- tratamento de ID inválido, tarefa não encontrada, JSON inválido e erros internos.

## Pré-requisitos

Antes de iniciar, instale em sua máquina:

- **Node.js** versão 20 ou superior;
- **npm**;
- **MongoDB** local ou uma conta no **MongoDB Atlas**.

## Instalação

1. Clone o repositório ou baixe os arquivos do projeto:

```bash
git clone https://github.com/Rejane-prog/minhas-tarefas-backend.git
```

2. Acesse a pasta do backend:

```bash
cd minhas-tarefas-backend
```

3. Instale as dependências:

```bash
npm install
```

## Configuração do .env

Crie o arquivo `.env` a partir do modelo `.env.example`.

No Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

No Linux ou macOS:

```bash
cp .env.example .env
```

Abra o arquivo `.env` e configure as variáveis:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/minhas-tarefas
```

Para usar o MongoDB Atlas, substitua a URI pelo endereço do seu cluster:

```env
PORT=3000
MONGODB_URI=mongodb+srv://USUARIO:SENHA@CLUSTER.mongodb.net/minhas-tarefas?retryWrites=true&w=majority
```

> **Atenção:** nunca envie o arquivo `.env` para o Git e não publique senhas ou URIs reais do MongoDB no código. O `.gitignore` já está configurado para ignorar esse arquivo.

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `PORT` | Não | Porta do servidor. Se não for informada, será usada a porta `3000`. |
| `MONGODB_URI` | Sim | URI de conexão com o MongoDB. |

## Como iniciar

Modo de desenvolvimento, com reinício automático pelo nodemon:

```bash
npm run dev
```

Modo de produção:

```bash
npm start
```

Após iniciar, a API estará disponível em:

```text
http://localhost:3000
```

Para verificar se o servidor está funcionando, acesse `GET http://localhost:3000/`. A resposta será:

```json
{
  "mensagem": "API Minhas Tarefas está funcionando!",
  "endpoints": "/api/tarefas"
}
```

## Endpoints da API

A URL base dos endpoints é `http://localhost:3000/api/tarefas`.

| Método | Endpoint | Descrição | Sucesso |
| --- | --- | --- | --- |
| `POST` | `/api/tarefas` | Cadastra uma nova tarefa | `201 Created` |
| `GET` | `/api/tarefas` | Lista todas as tarefas | `200 OK` |
| `GET` | `/api/tarefas/:id` | Consulta uma tarefa pelo ID | `200 OK` |
| `PUT` | `/api/tarefas/:id` | Atualiza uma tarefa | `200 OK` |
| `DELETE` | `/api/tarefas/:id` | Exclui uma tarefa | `200 OK` |

### Modelo da tarefa

| Campo | Tipo | Obrigatório | Padrão | Descrição |
| --- | --- | --- | --- | --- |
| `titulo` | String | Sim | - | Título da tarefa |
| `descricao` | String | Não | `""` | Descrição detalhada |
| `concluida` | Boolean | Não | `false` | Indica se a tarefa foi concluída |
| `createdAt` | Date | Automático | - | Data de criação |
| `updatedAt` | Date | Automático | - | Data da última atualização |

## Exemplos de JSON

### 1. Cadastrar tarefa

Requisição:

```http
POST /api/tarefas
Content-Type: application/json
```

```json
{
  "titulo": "Estudar Node.js",
  "descricao": "Revisar Express e Mongoose",
  "concluida": false
}
```

Resposta `201 Created`:

```json
{
  "_id": "692c8f1e8a3b4c5d6e7f8901",
  "titulo": "Estudar Node.js",
  "descricao": "Revisar Express e Mongoose",
  "concluida": false,
  "createdAt": "2026-11-30T12:00:00.000Z",
  "updatedAt": "2026-11-30T12:00:00.000Z"
}
```

Também é possível cadastrar apenas com o título:

```json
{
  "titulo": "Fazer compras"
}
```

Nesse caso, `descricao` será `""` e `concluida` será `false`.

### 2. Listar tarefas

Requisição:

```http
GET /api/tarefas
```

Resposta `200 OK`:

```json
[
  {
    "_id": "692c8f1e8a3b4c5d6e7f8901",
    "titulo": "Estudar Node.js",
    "descricao": "Revisar Express e Mongoose",
    "concluida": false,
    "createdAt": "2026-11-30T12:00:00.000Z",
    "updatedAt": "2026-11-30T12:00:00.000Z"
  },
  {
    "_id": "692c8f1e8a3b4c5d6e7f8902",
    "titulo": "Fazer compras",
    "descricao": "",
    "concluida": true,
    "createdAt": "2026-11-30T11:30:00.000Z",
    "updatedAt": "2026-11-30T11:45:00.000Z"
  }
]
```

### 3. Consultar tarefa por ID

Requisição:

```http
GET /api/tarefas/692c8f1e8a3b4c5d6e7f8901
```

Resposta `200 OK`:

```json
{
  "_id": "692c8f1e8a3b4c5d6e7f8901",
  "titulo": "Estudar Node.js",
  "descricao": "Revisar Express e Mongoose",
  "concluida": false,
  "createdAt": "2026-11-30T12:00:00.000Z",
  "updatedAt": "2026-11-30T12:00:00.000Z"
}
```

### 4. Atualizar tarefa

O `PUT` permite atualizar um ou mais campos. Ao menos um dos campos `titulo`, `descricao` ou `concluida` deve ser enviado.

Requisição:

```http
PUT /api/tarefas/692c8f1e8a3b4c5d6e7f8901
Content-Type: application/json
```

```json
{
  "titulo": "Estudar Node.js e Express",
  "concluida": true
}
```

Resposta `200 OK`:

```json
{
  "_id": "692c8f1e8a3b4c5d6e7f8901",
  "titulo": "Estudar Node.js e Express",
  "descricao": "Revisar Express e Mongoose",
  "concluida": true,
  "createdAt": "2026-11-30T12:00:00.000Z",
  "updatedAt": "2026-11-30T12:30:00.000Z"
}
```

### 5. Excluir tarefa

Requisição:

```http
DELETE /api/tarefas/692c8f1e8a3b4c5d6e7f8901
```

Resposta `200 OK`:

```json
{
  "mensagem": "Tarefa excluída com sucesso."
}
```

## Exemplos de erros

### Título ausente ou vazio

Resposta `400 Bad Request`:

```json
{
  "mensagem": "O campo \"titulo\" é obrigatório e não pode estar vazio."
}
```

### ID inválido

Resposta `400 Bad Request`:

```json
{
  "mensagem": "ID inválido."
}
```

### Tarefa não encontrada

Resposta `404 Not Found`:

```json
{
  "mensagem": "Tarefa não encontrada."
}
```

### Rota não encontrada

Resposta `404 Not Found`:

```json
{
  "mensagem": "Rota não encontrada.",
  "caminho": "/api/rota-inexistente"
}
```

### JSON inválido

Resposta `400 Bad Request`:

```json
{
  "mensagem": "JSON inválido no corpo da requisição."
}
```

### Erro interno

Resposta `500 Internal Server Error`:

```json
{
  "mensagem": "Erro interno do servidor. Tente novamente mais tarde."
}
```

## Códigos HTTP utilizados

| Código | Significado |
| --- | --- |
| `200` | Requisição concluída com sucesso |
| `201` | Tarefa criada com sucesso |
| `400` | Dados inválidos, ID inválido ou JSON malformado |
| `404` | Tarefa ou rota não encontrada |
| `500` | Erro interno do servidor |

## Estrutura das pastas

```text
minhas-tarefas-backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── tarefaController.js
│   ├── models/
│   │   └── Tarefa.js
│   ├── routes/
│   │   └── tarefaRoutes.js
│   └── app.js
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── server.js
```

### Responsabilidade de cada arquivo

- `src/config/db.js`: realiza a conexão com o MongoDB usando `MONGODB_URI`.
- `src/models/Tarefa.js`: define o schema da tarefa e as validações do banco.
- `src/controllers/tarefaController.js`: contém a lógica do CRUD e as respostas HTTP.
- `src/routes/tarefaRoutes.js`: define as rotas e associa cada uma ao controller.
- `src/app.js`: configura o Express, CORS, JSON, rotas, 404 e tratamento de erros.
- `server.js`: carrega o `.env`, conecta ao MongoDB e inicia o servidor.
- `.env.example`: modelo das variáveis de ambiente, sem dados reais.
- `.gitignore`: impede o versionamento de `node_modules`, `.env` e arquivos auxiliares.

## Testando os endpoints

Você pode testar a API com ferramentas como **Postman**, **Insomnia** ou **Thunder Client**.

Exemplo de cadastro usando `curl`:

```bash
curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d "{\"titulo\":\"Estudar Node.js\",\"descricao\":\"Revisar Express e Mongoose\"}"
```

Exemplo de listagem:

```bash
curl http://localhost:3000/api/tarefas
```

## Observações

- O CORS está habilitado para permitir a integração com o front-end.
- As datas `createdAt` e `updatedAt` são geradas automaticamente pelo Mongoose.
- A listagem retorna as tarefas da mais recente para a mais antiga.
- O arquivo `.env` não deve ser versionado; use sempre o `.env.example` como referência.

## Licença

Projeto desenvolvido para fins acadêmicos.
