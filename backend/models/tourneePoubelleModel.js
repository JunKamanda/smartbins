const db = require('../config/db');

// Lier une poubelle à une tournée
exports.lierPoubelleATournee = (tournee_id, poubelle_id, callback) => {
  db.query(
    'INSERT INTO tournee_poubelle (tournee_id, poubelle_id) VALUES (?, ?)',
    [tournee_id, poubelle_id],
    callback
  );
};

// Récupérer toutes les poubelles d'une tournée
exports.getPoubellesParTournee = (tournee_id, callback) => {
  db.query(
    `SELECT tp.id, tp.collecte_effectuee, tp.date_collecte, p.*
     FROM tournee_poubelle tp
     JOIN poubelles p ON tp.poubelle_id = p.id
     WHERE tp.tournee_id = ?`,
    [tournee_id],
    callback
  );
};

// Marquer une poubelle comme collectée
exports.marquerCollecte = (id, callback) => {
  db.query(
    'UPDATE tournee_poubelle SET collecte_effectuee = 1, date_collecte = NOW() WHERE id = ?',
    [id],
    callback
  );
};

// Supprimer une liaison
exports.supprimerLiaison = (id, callback) => {
  db.query('DELETE FROM tournee_poubelle WHERE id = ?', [id], callback);
};
