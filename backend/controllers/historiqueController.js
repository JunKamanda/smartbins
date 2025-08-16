const Historique = require('../models/historiqueModel');

exports.ajouter = (req, res) => {
  Historique.ajouterHistorique(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'Historique ajouté', id: result.insertId });
  });
};

exports.getAll = (req, res) => {
  Historique.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getByPoubelle = (req, res) => {
  const { id } = req.params;
  Historique.getByPoubelleId(id, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
