const Cardapio = require('../models/Cardapio');

module.exports = {
  async criar(req, res) {
    try {
      const item = await Cardapio.create(req.body);

      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao cadastrar item'
      });
    }
  },

  async listar(req, res) {
    try {
      const itens = await Cardapio.find();

      res.json(itens);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao listar cardápio'
      });
    }
  },

  async atualizar(req, res) {
    try {
      const item = await Cardapio.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

      if (!item) {
        return res.status(404).json({
          error: 'Item não encontrado'
        });
      }

      res.json(item);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao atualizar item'
      });
    }
  },

  async excluir(req, res) {
    try {
      const item = await Cardapio.findByIdAndDelete(req.params.id);

      if (!item) {
        return res.status(404).json({
          error: 'Item não encontrado'
        });
      }

      res.json({
        message: 'Item removido com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao excluir item'
      });
    }
  },

  async alterarDisponibilidade(req, res) {
    try {
      const item = await Cardapio.findByIdAndUpdate(
        req.params.id,
        { disponivel: req.body.disponivel },
        { new: true }
      );

      if (!item) {
        return res.status(404).json({
          error: 'Item não encontrado'
        });
      }

      res.json(item);
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao alterar disponibilidade'
      });
    }
  }
};