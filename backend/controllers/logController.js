const Log = require('../models/logModel');

exports.ajouter = (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message obligatoire" });

  Log.ajouterLog(message, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "Log ajouté", id: result.insertId });
  });
};

exports.getAll = (req, res) => {
  Log.getAllLogs((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
