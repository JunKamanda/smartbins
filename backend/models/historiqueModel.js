const db = require('../config/db');

// Créer un enregistrement d’historique
exports.ajouterHistorique = (data, callback) => {
  const { poubelle_id, niveau } = data;
  db.query(
    'INSERT INTO historique_remplissage (poubelle_id, niveau) VALUES (?, ?)',
    [poubelle_id, niveau],
    callback
  );
};

// Récupérer tous les historiques
exports.getAll = (callback) => {
  db.query('SELECT * FROM historique_remplissage ORDER BY date_enregistrement DESC', callback);
};

// Récupérer les historiques pour une poubelle spécifique
exports.getByPoubelleId = (poubelle_id, callback) => {
  db.query(
    'SELECT * FROM historique_remplissage WHERE poubelle_id = ? ORDER BY date_enregistrement DESC',
    [poubelle_id],
    callback
  );
};
