const express = require('express');
const router = express.Router();

const CardapioController = require('../controllers/CardapioController');

router.post('/', CardapioController.criar);
router.get('/', CardapioController.listar);
router.put('/:id', CardapioController.atualizar);
router.delete('/:id', CardapioController.excluir);
router.put('/:id/disponibilidade', CardapioController.alterarDisponibilidade);

module.exports = router;