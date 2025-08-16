const express = require('express');
const router = express.Router();
const controller = require('../controllers/historiqueController');

router.post('/', controller.ajouter);
router.get('/', controller.getAll);
router.get('/poubelle/:id', controller.getByPoubelle);

module.exports = router;
