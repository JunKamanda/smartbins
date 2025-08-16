const TourneePoubelle = require('../models/tourneePoubelleModel');

exports.lier = (req, res) => {
  const { tournee_id, poubelle_id } = req.body;
  if (!tournee_id || !poubelle_id) {
    return res.status(400).json({ error: 'tournee_id et poubelle_id requis' });
  }

  TourneePoubelle.lierPoubelleATournee(tournee_id, poubelle_id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'Poubelle liée à la tournée', id: result.insertId });
  });
};

exports.getByTournee = (req, res) => {
  const { id } = req.params;
  TourneePoubelle.getPoubellesParTournee(id, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.collecter = (req, res) => {
  const { id } = req.params;
  TourneePoubelle.marquerCollecte(id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Collecte enregistrée' });
  });
};

exports.supprimer = (req, res) => {
  const { id } = req.params;
  TourneePoubelle.supprimerLiaison(id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Liaison supprimée' });
  });
};
