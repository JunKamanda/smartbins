import React, { useEffect, useState } from 'react';
import { getTournees, createTournee, deleteTournee, terminerTournee } from '../services/tourneeServices';

function Tournees() {
  const [tournees, setTournees] = useState([]);
  const [agentNom, setAgentNom] = useState('');

  useEffect(() => {
    loadTournees();
  }, []);

  const loadTournees = async () => {
    try {
      const data = await getTournees();
      setTournees(data);
    } catch (err) {
      console.error("Erreur chargement tournées :", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTournee({ agent_nom: agentNom });
      setAgentNom('');
      loadTournees();
    } catch (err) {
      console.error("Erreur création :", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cette tournée ?")) {
      try {
        await deleteTournee(id);
        loadTournees();
      } catch (err) {
        console.error("Erreur suppression :", err);
      }
    }
  };

  const handleTerminer = async (id) => {
    if (window.confirm("Confirmer la fin de la tournée ?")) {
      try {
        await terminerTournee(id);
        loadTournees();
      } catch (err) {
        console.error("Erreur lors de la mise à jour :", err);
      }
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Tournées</h2>

      <form onSubmit={handleSubmit} className="mb-6 flex items-center space-x-4">
        <input
          type="text"
          placeholder="Nom de l'agent"
          value={agentNom}
          onChange={(e) => setAgentNom(e.target.value)}
          required
          className="border rounded px-4 py-2 flex-1"
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Créer
        </button>
      </form>

      <table className="w-full border-collapse bg-white shadow-md rounded text-center">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Agent</th>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Statut</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tournees.map((t) => (
            <tr key={t.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-2">{t.id}</td>
              <td className="px-4 py-2">{t.agent_nom}</td>
              <td className="px-4 py-2">{new Date(t.date_tournee).toLocaleString()}</td>
              <td className="px-4 py-2">
                <span
                  className={`px-2 py-1 rounded-full text-white text-sm font-semibold ${
                    t.statut === "EN_COURS" ? "bg-blue-600" : "bg-green-600"
                  }`}
                >
                  {t.statut}
                </span>
              </td>
              <td className="px-4 py-2 space-x-2">
                {t.statut === 'EN_COURS' && (
                  <button
                    onClick={() => handleTerminer(t.id)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                    title="Terminer"
                  >
                    ✔️
                  </button>
                )}
                <button
                  onClick={() => handleDelete(t.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  title="Supprimer"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tournees;
