const User = require('../models/User');

module.exports = {
  async criar(req, res) {
    const usuario = await User.create(req.body);
    res.json(usuario);
  },

  async listar(req, res) {
    const usuarios = await User.find();
    res.json(usuarios);
  },

  async login(req, res) {
    const { email, senha } = req.body;

    const usuario = await User.findOne({ email, senha });

    if (!usuario) {
      return res.status(401).json({
        error: 'Email ou senha inválidos'
      });
    }

    res.json(usuario);
  }
};