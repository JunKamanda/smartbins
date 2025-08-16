const express = require('express');
const router = express.Router();
const controller = require('../controllers/poubelleController');

// Liste toutes les poubelles
router.get('/', controller.getAll);

// Détail d'une poubelle par ID
router.get('/:id', controller.getById);

// Mise à jour d'une poubelle
router.put('/:id', controller.update);

// Ajout d'une nouvelle poubelle
router.post('/', controller.create);

//Supprime une poubelle
router.delete('/:id', controller.delete);

// ✅ Très important : exporter le router !
module.exports = router;
