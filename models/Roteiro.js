const mongoose = require("mongoose");

const roteiroSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
  },

  descricao: {
    type: String,
    required: true,
  },

  cidade: {
    type: String,
    required: true,
  },

  categoria: {
    type: String,
    required: true,
  },

  duracao: {
    type: String,
    required: true,
  },

  precoEstimado: {
    type: Number,
    required: true,
  },

  imagem: {
    type: String,
  },

  locais: [String],

  criadoEm: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Roteiro", roteiroSchema);
