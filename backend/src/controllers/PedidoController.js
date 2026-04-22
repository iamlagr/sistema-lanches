const Pedido = require('../models/Pedido');

module.exports = {
  async criar(req, res) {
    try {
      const { cliente, mesa, itens, pagamento } = req.body;

      const subtotal = itens.reduce((total, item) => {
        return total + item.preco * item.quantidade;
      }, 0);

      const taxaServico = subtotal * 0.27;
      const total = subtotal + taxaServico;

      const pedido = await Pedido.create({
        cliente,
        mesa,
        itens,
        subtotal,
        taxaServico,
        total,
        pagamento
      });

      res.status(201).json(pedido);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao criar pedido'
      });
    }
  },

  async listar(req, res) {
    try {
      const pedidos = await Pedido.find().sort({ createdAt: 1 });

      res.json(pedidos);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao listar pedidos'
      });
    }
  },

  async atualizarStatus(req, res) {
    try {
      const { status } = req.body;

      const pedido = await Pedido.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );

      if (!pedido) {
        return res.status(404).json({
          error: 'Pedido não encontrado'
        });
      }

      res.json(pedido);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao atualizar status'
      });
    }
  },

  async fecharPedido(req, res) {
    try {
      const pedido = await Pedido.findByIdAndUpdate(
        req.params.id,
        {
          status: 'Pago',
          fechado: true
        },
        { new: true }
      );

      if (!pedido) {
        return res.status(404).json({
          error: 'Pedido não encontrado'
        });
      }

      res.json(pedido);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao fechar pedido'
      });
    }
  }
};