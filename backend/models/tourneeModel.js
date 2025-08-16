const db = require('../config/db');

// Récupérer toutes les tournées
exports.getAllTournees = (callback) => {
  db.query('SELECT * FROM tournees ORDER BY date_tournee DESC', callback);
};

// Créer une tournée
exports.createTournee = (data, callback) => {
  const { agent_nom } = data;
  db.query(
    'INSERT INTO tournees (agent_nom) VALUES (?)',
    [agent_nom],
    callback
  );
};

// Mettre à jour le statut d’une tournée
exports.updateStatut = (id, statut, callback) => {
  db.query(
    'UPDATE tournees SET statut = ? WHERE id = ?',
    [statut, id],
    callback
  );
};

exports.deleteTournee = (id, callback) => {
  db.query('DELETE FROM tournees WHERE id = ?', [id], callback);
};

