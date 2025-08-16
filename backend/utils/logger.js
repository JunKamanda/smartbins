const Log = require('../models/logModel');

// Fonction pour enregistrer un log automatiquement
exports.enregistrerLog = (evenement, message) => {
  Log.ajouterLog(evenement, message, (err) => {
    if (err) {
      console.error("Erreur lors de l'enregistrement du log :", err);
    }
  });
};