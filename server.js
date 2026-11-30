require('dotenv').config({ quiet: true });

const mongoose = require('mongoose');
const app = require('./src/app');
const conectarBanco = require('./src/config/db');

const PORT = Number(process.env.PORT) || 3000;

const iniciarServidor = async () => {
  await conectarBanco();

  const servidor = app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });

  const encerrarServidor = (sinal) => {
    console.log(`\n${sinal} recebido. Encerrando o servidor...`);

    servidor.close(async () => {
      try {
        await mongoose.connection.close();
        console.log('Conexão com o MongoDB encerrada.');
        process.exit(0);
      } catch (erro) {
        console.error('Erro ao encerrar a conexão com o MongoDB:', erro.message);
        process.exit(1);
      }
    });
  };

  process.on('SIGINT', () => encerrarServidor('SIGINT'));
  process.on('SIGTERM', () => encerrarServidor('SIGTERM'));
};

iniciarServidor().catch((erro) => {
  console.error('Não foi possível iniciar o servidor:', erro.message);
  process.exit(1);
});
