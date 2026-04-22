const mongoose = require('mongoose');

async function connectDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('Banco conectado');
  } catch (error) {
    console.error('Erro ao conectar:', error.message);
  }
}

module.exports = connectDatabase;