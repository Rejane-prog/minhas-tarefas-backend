const mongoose = require('mongoose');

const tarefaSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'O título é obrigatório.'],
      trim: true,
      validate: {
        validator: (valor) => typeof valor === 'string' && valor.trim().length > 0,
        message: 'O título não pode estar vazio.',
      },
    },
    descricao: {
      type: String,
      trim: true,
      default: '',
    },
    concluida: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model('Tarefa', tarefaSchema);
