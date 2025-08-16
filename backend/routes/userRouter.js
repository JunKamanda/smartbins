const express = require('express');
const router = express.Router();
const controller = require('../controllers/userController');

router.get('/', controller.getAll);
router.post('/', controller.create);
router.post('/login', controller.login);
router.delete('/:id', controller.delete);
router.put('/:id/actif', controller.setActif); // Activer/Désactiver
router.put('/:id', controller.update); 

module.exports = router;
