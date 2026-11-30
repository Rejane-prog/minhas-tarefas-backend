const express = require('express');
const cors = require('cors');
const tarefaRoutes = require('./routes/tarefaRoutes');

const app = express();

// Remove o cabeçalho que identifica o framework.
app.disable('x-powered-by');

// Permite requisições de diferentes origens (ex.: front-end em outra porta).
app.use(cors());

// Habilita a leitura de JSON no corpo das requisições.
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API Minhas Tarefas está funcionando!',
    endpoints: '/api/tarefas',
  });
});

app.use('/api/tarefas', tarefaRoutes);

// Rota não encontrada.
app.use((req, res) => {
  res.status(404).json({
    mensagem: 'Rota não encontrada.',
    caminho: req.originalUrl,
  });
});

// Tratamento centralizado de erros.
app.use((erro, req, res, next) => {
  if (res.headersSent) {
    return next(erro);
  }

  if (erro.name === 'ValidationError') {
    const erros = Object.values(erro.errors).map((item) => item.message);
    return res.status(400).json({
      mensagem: 'Erro de validação.',
      erros,
    });
  }

  if (erro.name === 'CastError') {
    return res.status(400).json({
      mensagem: `Valor inválido para o campo "${erro.path}".`,
    });
  }

  if (
    erro instanceof SyntaxError &&
    erro.status === 400 &&
    erro.type === 'entity.parse.failed'
  ) {
    return res.status(400).json({
      mensagem: 'JSON inválido no corpo da requisição.',
    });
  }

  console.error('Erro não tratado:', erro);

  return res.status(500).json({
    mensagem: 'Erro interno do servidor. Tente novamente mais tarde.',
  });
});

module.exports = app;
