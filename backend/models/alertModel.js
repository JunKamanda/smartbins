const db = require('../config/db');

// Créer une alerte
exports.createAlerte = (data, callback) => {
  const { poubelle_id, type_alerte, message, niveau_remplissage } = data;
  db.query(
    'INSERT INTO alertes (poubelle_id, type_alerte, message, niveau_remplissage) VALUES (?, ?, ?, ?)',
    [poubelle_id, type_alerte, message, niveau_remplissage],
    callback
  );
};

// Obtenir toutes les alertes
exports.getAllAlertes = (callback) => {
  db.query('SELECT * FROM alertes ORDER BY date_alerte DESC', callback);
};

exports.getDernieresAlertes = (limit, callback) => {
  db.query(
    'SELECT * FROM alertes ORDER BY date_alerte DESC LIMIT ?',
    [limit],
    callback
  );
};


// Marquer une alerte comme traitée
exports.marquerCommeTraitee = (id, callback) => {
  db.query('UPDATE alertes SET est_traitee = 1 WHERE id = ?', [id], callback);
};

// Supprimer une alerte
exports.deleteAlerte = (id, callback) => {
  db.query('DELETE FROM alertes WHERE id = ?', [id], callback);
};