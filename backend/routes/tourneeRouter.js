const express = require('express');
const router = express.Router();
const controller = require('../controllers/tourneeController');

router.get('/', controller.getAll);
router.post('/', controller.create);
router.put('/:id/statut', controller.updateStatut);
router.delete('/:id', controller.deleteTournee);

module.exports = router;
