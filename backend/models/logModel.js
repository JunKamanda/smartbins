const db = require('../config/db');

// Ajouter un log
exports.ajouterLog = (evenement, message, callback) => {
  const sql = 'INSERT INTO logs_systeme (evenement, message) VALUES (?, ?)';
  db.query(sql, [evenement, message], callback);
};

// Récupérer tous les logs
exports.getAllLogs = (callback) => {
  db.query(
    'SELECT * FROM logs_systeme ORDER BY date_log DESC',
    callback
  );
};
