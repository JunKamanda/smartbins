const Poubelle = require('../models/poubelleModel');
const { enregistrerLog } = require('../utils/logger'); // importer la fonction
const Historique = require('../models/historiqueModel');
const Alerte = require('../models/alertModel'); // ⬅️ Ajout nécessaire

function determinerStatut(niveau) {
  if (niveau <= 30) return "VIDE";
  else if (niveau <= 60) return "PARTIELLEMENT PLEINE";
  else if (niveau <= 80) return "PLEINE";
  else return "CRITIQUE";
}

// Liste de toutes les poubelles
exports.getAll = (req, res) => {
  Poubelle.getAllPoubelles((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Détails d'une poubelle
exports.getById = (req, res) => {
  const id = req.params.id;
  Poubelle.getPoubelleById(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0] || {});
  });
};

// Mise à jour
exports.update = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  data.statut = determinerStatut(data.niveau_remplissage);

  // 1. Mise à jour de la poubelle
  Poubelle.updatePoubelle(id, data, (err) => {
    if (err) return res.status(500).json({ error: err });

    // 2. Ajout à l'historique
    const historiqueData = {
      poubelle_id: id,
      niveau: data.niveau_remplissage,
    };

    Historique.ajouterHistorique(historiqueData, (histErr) => {
      if (histErr) {
        console.error("Erreur lors de l'enregistrement de l’historique :", histErr);
        // on continue quand même
      }
    });

    // 3. Analyse du niveau de remplissage pour alerte automatique
    if (data.niveau_remplissage >= 80) {
      const niveau = data.niveau_remplissage;
      let typeAlerte = "Remplissage élevé";
      let message = `Poubelle ID ${id} a atteint un niveau critique de ${niveau}%.`;

      const alerte = {
        poubelle_id: id,
        type_alerte: typeAlerte,
        message: message,
        niveau_remplissage: niveau,
      };

      Alerte.createAlerte(alerte, (alerteErr) => {
        if (alerteErr) {
          console.error("⚠️ Erreur création alerte automatique :", alerteErr);
        } else {
          enregistrerLog("Alerte", `Alerte générée automatiquement pour poubelle ID ${id}`);
        }
      });
    }

    res.json({
      message: 'Poubelle mise à jour avec succès, historique enregistré, et alerte automatique si nécessaire.'
    });
  });
};

// Création
exports.create = (req, res) => {
  const data = req.body;
  data.statut = determinerStatut(data.niveau_remplissage || 0);

  Poubelle.createPoubelle(data, (err, result) => {
    if (err) return res.status(500).json({ error: err });

    const poubelleId = result.insertId;

    // 🔔 Alerte automatique
    const alerteData = {
      poubelle_id: poubelleId,
      type_alerte: "INFORMATION",
      message: `Nouvelle poubelle créée avec le code ${data.codePoubelle}.`,
      niveau_remplissage: data.niveau_remplissage || 0
    };

    Alerte.createAlerte(alerteData, (alerteErr) => {
      if (alerteErr) console.error("Erreur alerte création :", alerteErr);
    });

    // 📝 Log
    enregistrerLog("Création", `Poubelle ajoutée avec le code ${data.codePoubelle}`);

    res.status(201).json({ message: 'Poubelle créée.', id: poubelleId });
  });
};

// Suppression
exports.delete = (req, res) => {
  const id = req.params.id;
  Poubelle.deletePoubelle(id, (err, result) => {
    if (err) {
      console.error('Erreur lors de la suppression :', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Poubelle non trouvée' });
    }

    // 🔔 Alerte automatique
    const alerteData = {
      poubelle_id: id,
      type_alerte: "SUPPRESSION",
      message: `La poubelle avec l'ID ${id} a été supprimée.`,
      niveau_remplissage: 0
    };

    Alerte.createAlerte(alerteData, (alerteErr) => {
      if (alerteErr) console.error("Erreur alerte suppression :", alerteErr);
    });

    // 📝 Log
    enregistrerLog("Suppression", `Poubelle supprimée avec l'ID ${id}`);

    res.status(200).json({ message: 'Poubelle supprimée avec succès' });
  });
};



