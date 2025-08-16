const db = require('../config/db');
//Trouver un utilisateur par email
exports.getByEmail = (email, callback) => {
  db.query('SELECT * FROM utilisateurs WHERE email = ?', [email], callback)
}

// Créer un utilisateur
exports.creerUtilisateur = (data, callback) => {
  const { nom, email, mot_de_passe, role, actif } = data;
  db.query(
    'INSERT INTO utilisateurs (nom, email, mot_de_passe, role, actif) VALUES (?, ?, ?, ?, ?)',
    [nom, email, mot_de_passe, role || 'agent', actif !== undefined ? actif : 1],
    callback
  );
};

// Obtenir tous les utilisateurs
exports.getAllUtilisateurs = (callback) => {
  db.query('SELECT id, nom, email, role, actif FROM utilisateurs', callback);
};

// Supprimer un utilisateur
exports.deleteUtilisateur = (id, callback) => {
  db.query('DELETE FROM utilisateurs WHERE id = ?', [id], callback);
};

// Mettre à jour un utilisateur
exports.updateUtilisateur = (id, data, callback) => {
  const {nom, email, role} = data
  db.query('UPDATE utilisateurs SET nom = ?, email = ?, role = ? WHERE id = ?', [nom, email, role, id], callback);
};

// Activer/Désactiver un utilisateur
exports.setActif = (id, actif, callback) => {
  db.query('UPDATE utilisateurs SET actif = ? WHERE id = ?', [actif, id], callback);
};
