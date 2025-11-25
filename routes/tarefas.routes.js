const express = require('express');
const router = express.Router();
const tarefasController = require('../controllers/tarefas.controller');

router.post('/', tarefasController.createTarefa);
router.get('/', tarefasController.getAllTarefas);
router.put('/:id', tarefasController.updateTarefa);
router.delete('/:id', tarefasController.deleteTarefa);

module.exports = router;