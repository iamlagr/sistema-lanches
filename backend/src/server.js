require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDatabase = require('./config/database');

const userRoutes = require('./routes/userRoutes');
const cardapioRoutes = require('./routes/cardapioRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

connectDatabase();

app.use('/usuarios', userRoutes);
app.use('/cardapio', cardapioRoutes);
app.use('/pedidos', pedidoRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando' });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});