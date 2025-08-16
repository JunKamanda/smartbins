const express = require('express');
const router = express.Router();
const controller = require('../controllers/logController');

router.post('/', controller.ajouter);
router.get('/', controller.getAll);

module.exports = router;
