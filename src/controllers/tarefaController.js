const mongoose = require('mongoose');
const Tarefa = require('../models/Tarefa');

const idValido = (id) => mongoose.Types.ObjectId.isValid(id);

const tituloValido = (titulo) =>
  typeof titulo === 'string' && titulo.trim().length > 0;

/**
 * POST /api/tarefas
 * Cadastra uma nova tarefa.
 */
const criarTarefa = async (req, res, next) => {
  try {
    const { titulo, descricao, concluida } = req.body || {};

    if (!tituloValido(titulo)) {
      return res.status(400).json({
        mensagem: 'O campo "titulo" é obrigatório e não pode estar vazio.',
      });
    }

    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
      return res.status(400).json({
        mensagem: 'O campo "descricao" deve ser um texto.',
      });
    }

    if (concluida !== undefined && typeof concluida !== 'boolean') {
      return res.status(400).json({
        mensagem: 'O campo "concluida" deve ser um booleano.',
      });
    }

    const dados = {
      titulo: titulo.trim(),
      concluida: concluida ?? false,
    };

    if (descricao !== undefined && descricao !== null) {
      dados.descricao = descricao.trim();
    }

    const tarefa = await Tarefa.create(dados);

    return res.status(201).json(tarefa);
  } catch (erro) {
    return next(erro);
  }
};

/**
 * GET /api/tarefas
 * Lista todas as tarefas, das mais recentes para as mais antigas.
 */
const listarTarefas = async (req, res, next) => {
  try {
    const tarefas = await Tarefa.find().sort({ createdAt: -1 });
    return res.status(200).json(tarefas);
  } catch (erro) {
    return next(erro);
  }
};

/**
 * GET /api/tarefas/:id
 * Consulta uma tarefa pelo ID.
 */
const buscarTarefaPorId = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!idValido(id)) {
      return res.status(400).json({ mensagem: 'ID inválido.' });
    }

    const tarefa = await Tarefa.findById(id);

    if (!tarefa) {
      return res.status(404).json({ mensagem: 'Tarefa não encontrada.' });
    }

    return res.status(200).json(tarefa);
  } catch (erro) {
    return next(erro);
  }
};

/**
 * PUT /api/tarefas/:id
 * Atualiza uma tarefa existente. Os campos são opcionais,
 * mas ao menos um deve ser informado.
 */
const atualizarTarefa = async (req, res, next) => {
  try {
    const { id } = req.params;
    const corpo = req.body || {};
    const { titulo, descricao, concluida } = corpo;

    if (!idValido(id)) {
      return res.status(400).json({ mensagem: 'ID inválido.' });
    }

    const temCampoPermitido = ['titulo', 'descricao', 'concluida'].some(
      (campo) => corpo[campo] !== undefined
    );

    if (!temCampoPermitido) {
      return res.status(400).json({
        mensagem:
          'Informe ao menos um campo para atualização: "titulo", "descricao" ou "concluida".',
      });
    }

    if (titulo !== undefined && !tituloValido(titulo)) {
      return res.status(400).json({
        mensagem: 'O campo "titulo" não pode estar vazio.',
      });
    }

    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
      return res.status(400).json({
        mensagem: 'O campo "descricao" deve ser um texto.',
      });
    }

    if (concluida !== undefined && typeof concluida !== 'boolean') {
      return res.status(400).json({
        mensagem: 'O campo "concluida" deve ser um booleano.',
      });
    }

    const tarefa = await Tarefa.findById(id);

    if (!tarefa) {
      return res.status(404).json({ mensagem: 'Tarefa não encontrada.' });
    }

    if (titulo !== undefined) {
      tarefa.titulo = titulo.trim();
    }

    if (descricao !== undefined) {
      tarefa.descricao = descricao === null ? '' : descricao.trim();
    }

    if (concluida !== undefined) {
      tarefa.concluida = concluida;
    }

    await tarefa.save();

    return res.status(200).json(tarefa);
  } catch (erro) {
    return next(erro);
  }
};

/**
 * DELETE /api/tarefas/:id
 * Exclui uma tarefa pelo ID.
 */
const excluirTarefa = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!idValido(id)) {
      return res.status(400).json({ mensagem: 'ID inválido.' });
    }

    const tarefa = await Tarefa.findByIdAndDelete(id);

    if (!tarefa) {
      return res.status(404).json({ mensagem: 'Tarefa não encontrada.' });
    }

    return res.status(200).json({ mensagem: 'Tarefa excluída com sucesso.' });
  } catch (erro) {
    return next(erro);
  }
};

module.exports = {
  criarTarefa,
  listarTarefas,
  buscarTarefaPorId,
  atualizarTarefa,
  excluirTarefa,
};
