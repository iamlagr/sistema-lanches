const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema(
  {
    cliente: {
      type: String,
      required: true
    },

    mesa: {
      type: Number
    },

    itens: [
      {
        produto: String,
        quantidade: Number,
        observacao: String,
        preco: Number
      }
    ],

    subtotal: Number,

    taxaServico: Number,

    total: Number,

    status: {
      type: String,
      enum: ['Pendente', 'Em preparo', 'Pronto', 'Pago'],
      default: 'Pendente'
    },

    pagamento: {
      type: String,
      enum: ['Dinheiro', 'Cartao', 'PIX']
    },

    fechado: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Pedido', PedidoSchema);