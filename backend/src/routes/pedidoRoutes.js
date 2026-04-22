const express = require('express');
const router = express.Router();
const PedidoController = require('../controllers/PedidoController');

router.post('/', PedidoController.criar);
router.get('/', PedidoController.listar);
router.put('/:id/status', PedidoController.atualizarStatus);
router.put('/:id/fechar', PedidoController.fecharPedido);

module.exports = router;