const mongoose = require('mongoose');

/**
 * Realiza a conexão com o MongoDB utilizando a variável MONGODB_URI.
 * A URI fica apenas no arquivo .env e nunca deve ser versionada.
 */
const conectarBanco = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      'A variável MONGODB_URI não foi definida. Crie o arquivo .env com base no .env.example.'
    );
  }

  await mongoose.connect(uri);

  const { host, name } = mongoose.connection;
  console.log(`MongoDB conectado com sucesso: ${host}/${name}`);
};

module.exports = conectarBanco;
