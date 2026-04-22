const mongoose = require('mongoose');

const CardapioSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },

  categoria: {
    type: String,
    required: true
  },

  descricao: {
    type: String
  },

  preco: {
    type: Number,
    required: true
  },

  disponivel: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Cardapio', CardapioSchema);