const Alerte = require('../models/alertModel');

exports.getAll = (req, res) => {
  const limit = parseInt(req.query.limit) || null;

  if (limit) {
    Alerte.getDernieresAlertes(limit, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  } else {
    Alerte.getAllAlertes((err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  }
};


exports.create = (req, res) => {
  Alerte.createAlerte(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'Alerte créée', id: result.insertId });
  });
};

exports.traiter = (req, res) => {
  const id = req.params.id;
  Alerte.marquerCommeTraitee(id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Alerte marquée comme traitée.' });
  });
};

exports.delete = (req, res) => {
  const id = req.params.id;
  Alerte.deleteAlerte(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Alerte non trouvée' });
    }
    res.status(200).json({ message: 'Alerte supprimée avec succès' });
  });
};
