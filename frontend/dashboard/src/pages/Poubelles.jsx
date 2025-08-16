import React, { useEffect, useState } from 'react';
import { getPoubelles, addPoubelle, updatePoubelle, deletePoubelle } from '../services/poubelleServices';

function Poubelles() {
  const [poubelles, setPoubelles] = useState([]);
  const [form, setForm] = useState({
    codePoubelle: '',
    localisation: '',
    niveau_remplissage: 0,
    statut: 'VIDE'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadPoubelles();
  }, []);

  const loadPoubelles = async () => {
    try {
      const data = await getPoubelles();
      setPoubelles(data);
    } catch (err) {
      console.error('Erreur lors du chargement des poubelles:', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updatePoubelle(editingId, form);
      } else {
        await addPoubelle(form);
      }

      setForm({ codePoubelle: '', localisation: '', niveau_remplissage: 0, statut: 'VIDE' });
      setEditingId(null);
      loadPoubelles();
    } catch (err) {
      console.error('Erreur lors de la soumission :', err);
    }
  };

  const handleEdit = (pb) => {
    setForm({
      codePoubelle: pb.codePoubelle,
      localisation: pb.localisation,
      niveau_remplissage: pb.niveau_remplissage,
      statut: pb.statut
    });
    setEditingId(pb.id);
  };

  const handleCancel = () => {
    setForm({ codePoubelle: '', localisation: '', niveau_remplissage: 0, statut: 'VIDE' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
  const confirm = window.confirm("Voulez-vous vraiment supprimer cette poubelle ?");
  if (!confirm) return;

  try {
    await deletePoubelle(id);
    loadPoubelles();
  } catch (err) {
    console.error('Erreur lors de la suppression :', err);
  }
};


  return (
    <div className="p-6 max-w-7xl mx-auto">
  <h2 className="text-2xl font-bold text-gray-800 mb-6">
    {editingId ? "Modifier une poubelle" : "Ajouter une poubelle"}
  </h2>

  <form
    onSubmit={handleSubmit}
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
  >
    <input
      type="text"
      name="codePoubelle"
      placeholder="Code poubelle"
      value={form.codePoubelle}
      onChange={handleChange}
      required
      className="border px-4 py-2 rounded"
    />
    <input
      type="text"
      name="localisation"
      placeholder="Localisation"
      value={form.localisation}
      onChange={handleChange}
      required
      className="border px-4 py-2 rounded"
    />
    <input
      type="number"
      name="niveau_remplissage"
      placeholder="Niveau (%)"
      value={form.niveau_remplissage}
      onChange={handleChange}
      required
      min="0"
      max="100"
      className="border px-4 py-2 rounded"
    />
    {/* <select
      name="statut"
      value={form.statut}
      onChange={handleChange}
      className="border px-4 py-2 rounded"
    >
      <option value="VIDE">VIDE</option>
      <option value="VIDE">Partiellement pleine</option>
      <option value="PLEINE">PLEINE</option>
    </select> */}

    <div className="md:col-span-2 flex gap-4">
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {editingId ? "Mettre à jour" : "Ajouter"}
      </button>
      {editingId && (
        <button
          type="button"
          onClick={handleCancel}
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Annuler
        </button>
      )}
    </div>
  </form>

  <h2 className="text-xl font-semibold mb-4">Liste des poubelles</h2>
  <div className="overflow-x-auto shadow-md rounded bg-white mt-4">
    <table className="w-full border-collapse bg-white shadow-md rounded text-center">
  <thead className="bg-gray-100 text-gray-700">
    <tr>
      <th className="px-4 py-2">ID</th>
      <th className="px-4 py-2">Code</th>
      <th className="px-4 py-2">Localisation</th>
      <th className="px-4 py-2">Niveau</th>
      <th className="px-4 py-2">Statut</th>
      <th className="px-4 py-2">Date MAJ</th>
      <th className="px-4 py-2">Actions</th>
    </tr>
  </thead>
  <tbody>
    {poubelles.map((pb) => (
      <tr key={pb.id} className="border-b hover:bg-gray-50">
        <td className="px-4 py-2">{pb.id}</td>
        <td className="px-4 py-2">{pb.codePoubelle}</td>
        <td className="px-4 py-2">{pb.localisation}</td>
        <td className="px-4 py-2">{pb.niveau_remplissage}%</td>
        <td className="px-4 py-2">
          <span
            className={`px-2 py-1 rounded-full text-white text-sm font-semibold ${
              pb.statut === "PLEINE" ? "bg-red-600" : "bg-green-600"
            }`}
          >
            {pb.statut}
          </span>
        </td>
        <td className="px-4 py-2">
          {new Date(pb.date_maj).toLocaleString()}
        </td>
        <td className="px-4 py-2 space-x-2">
          <button
            onClick={() => handleEdit(pb)}
            className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
            title="Modifier"
          >
            ✏️
          </button>
          <button
            onClick={() => handleDelete(pb.id)}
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
</div>

  );
}

export default Poubelles;
