const db = require('../config/db');

// Obtenir toutes les poubelles
exports.getAllPoubelles = (callback) => {
  db.query('SELECT * FROM poubelles', callback);
};

// Obtenir une poubelle par ID
exports.getPoubelleById = (id, callback) => {
  db.query('SELECT * FROM poubelles WHERE id = ?', [id], callback);
};

// Mettre à jour une poubelle (niveau + statut)
exports.updatePoubelle = (id, data, callback) => {
  const { niveau_remplissage, statut } = data;
  db.query(
    'UPDATE poubelles SET niveau_remplissage = ?, statut = ?, date_maj = NOW() WHERE id = ?',
    [niveau_remplissage, statut, id],
    callback
  );
};

// Ajouter une nouvelle poubelle
exports.createPoubelle = (data, callback) => {
  const { codePoubelle, localisation, niveau_remplissage, statut } = data;
  db.query(
    'INSERT INTO poubelles (codePoubelle, localisation, niveau_remplissage, statut) VALUES (?, ?, ?, ?)',
    [codePoubelle, localisation, niveau_remplissage, statut],
    callback
  );
};

//Supprimer une poubelle
exports.deletePoubelle = (id, callback) => {
  db.query('DELETE FROM poubelles WHERE id = ?', [id], callback);
};