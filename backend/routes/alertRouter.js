const express = require('express');
const router = express.Router();
const controller = require('../controllers/alertController');

router.get('/', controller.getAll);
router.post('/', controller.create);
router.put('/:id/traiter', controller.traiter);
router.delete('/:id', controller.delete);

module.exports = router;
