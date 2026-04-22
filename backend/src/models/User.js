const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  nome: String,
  email: String,
  senha: String,
  cargo: String
});

module.exports = mongoose.model('User', UserSchema);