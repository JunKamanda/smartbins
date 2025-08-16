const express = require('express');
const router = express.Router();
const controller = require('../controllers/tourneePoubelleController');

// Lier une poubelle à une tournée
router.post('/', controller.lier);

// Obtenir toutes les poubelles associées à une tournée
router.get('/:id', controller.getByTournee);

// Marquer une collecte comme effectuée
router.put('/:id/collecte', controller.collecter);

// Supprimer une liaison
router.delete('/:id', controller.supprimer);

module.exports = router;
