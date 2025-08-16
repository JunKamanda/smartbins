const User = require('../models/userModel');
const bcrypt = require('bcrypt');

exports.getAll = (req, res) => {
  User.getAllUtilisateurs((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = async (req, res) => {
  const data = req.body;

  try {
    // 🔐 Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(data.mot_de_passe, 10);
    data.mot_de_passe = hashedPassword;

    // ✅ Création de l'utilisateur avec mot de passe sécurisé
    User.creerUtilisateur(data, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.status(201).json({ message: 'Utilisateur créé', id: result.insertId });
    });

  } catch (err) {
    res.status(500).json({ error: "Erreur lors du hachage du mot de passe" });
  }
};


exports.delete = (req, res) => {
  const id = req.params.id;
  User.deleteUtilisateur(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Utilisateur non trouvé' });
    res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
  });
};

exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  User.updateUtilisateur(id, data, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(200).json({ message: 'Utilisateur mis à jour avec succès' });
  });
};

exports.setActif = (req, res) => {
  const id = req.params.id;
  const { actif } = req.body;
  User.setActif(id, actif, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: `Utilisateur ${actif ? 'activé' : 'désactivé'}.` });
  });
};

exports.login = (req, res) => {
  const { email, mot_de_passe } = req.body;

  User.getByEmail(email, (err, results) => {
    if (err) return res.status(500).json({ error: err });

    const user = results[0];
    if (!user) return res.status(401).json({ error: "Utilisateur non trouvé" });

    // Vérification du mot de passe
    bcrypt.compare(mot_de_passe, user.mot_de_passe, (bcryptErr, isMatch) => {
      if (bcryptErr) return res.status(500).json({ error: bcryptErr });
      if (!isMatch) return res.status(401).json({ error: "Mot de passe incorrect" });

      // Connexion réussie
      res.json({
        message: "Connexion réussie",
        user: {
          id: user.id,
          nom: user.nom,
          email: user.email,
          role: user.role
        }
      });
    });
  });
};
