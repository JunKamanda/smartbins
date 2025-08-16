import React, { useEffect, useState } from 'react';
// import { getAlertes, deleteAlerte, createAlerte, markAsTraitee } from '../services/alerteServices';
import { getAlertes, deleteAlerte, markAsTraitee } from '../services/alerteServices';

function Alertes() {
  const [alertes, setAlertes] = useState([]);
  // const [form, setForm] = useState({
  //   poubelle_id: '',
  //   message: '',
  // });

  useEffect(() => {
    loadAlertes();
  }, []);

  const loadAlertes = async () => {
    try {
      const data = await getAlertes();
      setAlertes(data);
    } catch (err) {
      console.error('Erreur lors du chargement des alertes :', err);
    }
  };

  // const handleChange = (e) => {
  //   setForm({ ...form, [e.target.name]: e.target.value });
  // };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     await createAlerte(form);
  //     setForm({ poubelle_id: '', message: '' });
  //     loadAlertes();
  //   } catch (err) {
  //     console.error('Erreur lors de la création :', err);
  //   }
  // };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette alerte ?')) {
      try {
        await deleteAlerte(id);
        loadAlertes();
      } catch (err) {
        console.error('Erreur lors de la suppression :', err);
      }
    }
  };

  const handleTraiter = async (id) => {
    try {
      await markAsTraitee(id);
      loadAlertes();
    } catch (err) {
      console.error("Erreur lors du traitement de l'alerte :", err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">Alertes</h2>

  {/* <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    <input
      type="number"
      name="poubelle_id"
      placeholder="ID de la poubelle"
      value={form.poubelle_id}
      onChange={handleChange}
      required
      className="border px-4 py-2 rounded"
    />
    <input
      type="text"
      name="message"
      placeholder="Message d'alerte"
      value={form.message}
      onChange={handleChange}
      required
      className="border px-4 py-2 rounded"
    />
    <div className="sm:col-span-2">
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Envoyer
      </button>
    </div>
  </form> */}

  <h3 className="text-xl font-semibold mb-4">Liste des alertes</h3>
  <div className="overflow-x-auto">
  <div className="overflow-x-auto shadow-md rounded bg-white mt-4">
    <table className="w-full border-collapse bg-white shadow rounded text-center">
  <thead className="bg-gray-100 text-gray-700">
    <tr>
      <th className="px-4 py-2">ID</th>
      <th className="px-4 py-2">Poubelle</th>
      <th className="px-4 py-2">Message</th>
      <th className="px-4 py-2">Date</th>
      <th className="px-4 py-2">Actions</th>
    </tr>
  </thead>
  <tbody>
    {alertes.map((al) => (
      <tr key={al.id} className="border-t">
        <td className="px-4 py-2">{al.id}</td>
        <td className="px-4 py-2">{al.poubelle_id}</td>
        <td className="px-4 py-2">{al.message}</td>
        <td className="px-4 py-2">{new Date(al.date_alerte).toLocaleString()}</td>
        <td className="px-4 py-2 flex justify-center items-center gap-3">
          {al.est_traitee ? (
            <span className="text-green-600 font-semibold">Traitée</span>
          ) : (
            <button
              onClick={() => handleTraiter(al.id)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-sm"
            >
              Traiter
            </button>
          )}

          <button
            onClick={() => handleDelete(al.id)}
            title="Supprimer"
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          >
            🗑️
          </button>
        </td>
      </tr>
    ))}
  </tbody>
  </table>
  </div>
  </div>
</div>

  );
}

export default Alertes;
