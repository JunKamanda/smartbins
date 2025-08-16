const Tournee = require('../models/tourneeModel');

exports.getAll = (req, res) => {
  Tournee.getAllTournees((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  Tournee.createTournee(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'Tournée créée', id: result.insertId });
  });
};

exports.updateStatut = (req, res) => {
  const id = req.params.id;
  const { statut } = req.body;
  Tournee.updateStatut(id, statut, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Statut de la tournée mis à jour.' });
  });
};

exports.deleteTournee = (req, res) => {
  const id = req.params.id;
  Tournee.deleteTournee(id, (err, result) => {
    if (err) return res.status(500).json({ error: 'Erreur serveur' });

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Tournée non trouvée' });
    }

    res.json({ message: 'Tournée supprimée avec succès.' });
  });
};

