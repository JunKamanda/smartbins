import React, { useEffect, useState } from 'react';
import {
  getUtilisateurs,
  setUtilisateurActif,
  createUtilisateur,
  updateUtilisateur,
  deleteUtilisateur
} from '../services/utilisateurServices';

function Utilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [form, setForm] = useState({
    nom: '',
    email: '',
    mot_de_passe: '',
    role: 'agent',
    actif: 1
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadUtilisateurs();
  }, []);
const handleToggle = async (id, currentActif)=>{
  try{
    await setUtilisateurActif(id, !currentActif);
    loadUtilisateurs();
  } catch (err){
    console.log("Erreur lors de la mise à jour du statut :", err);
    
  }
};
  const loadUtilisateurs = async () => {
    const data = await getUtilisateurs();
    setUtilisateurs(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateUtilisateur(editingId, form);
    } else {
      await createUtilisateur(form);
    }
    setForm({ nom: '', email: '', mot_de_passe: '', role: 'agent', actif: 1 });
    setEditingId(null);
    loadUtilisateurs();
  };

  const handleEdit = (u) => {
    setForm({ ...u });
    setEditingId(u.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Confirmer la suppression ?")) {
      await deleteUtilisateur(id);
      loadUtilisateurs();
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Gestion des utilisateurs</h2>

      <form onSubmit={handleSubmit} className="space-y-3 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <input type="text" name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} className="border p-2 rounded" required />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2 rounded" required />
          {!editingId && (
            <input type="password" name="mot_de_passe" placeholder="Mot de passe" value={form.mot_de_passe} onChange={handleChange} className="border p-2 rounded" required />
          )}
          <select name="role" value={form.role} onChange={handleChange} className="border p-2 rounded">
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
          </select>
          <select name="actif" value={form.actif} onChange={handleChange} className="border p-2 rounded">
            <option value={1}>Actif</option>
            <option value={0}>Inactif</option>
          </select>
        </div>
        <div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded" type="submit">
            {editingId ? "Mettre à jour" : "Ajouter"}
          </button>
          {editingId && (
            <button type="button" onClick={() => setEditingId(null)} className="ml-4 text-sm text-gray-500">Annuler</button>
          )}
        </div>
      </form>

      <table className="w-full border-collapse bg-white shadow-md rounded text-center">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2">Nom</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Rôle</th>
            <th className="px-4 py-2">Actif</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {utilisateurs.map((u) => (
            <tr key={u.id} className="border-b">
              <td>{u.nom}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.actif ? '✔️' : '❌'}</td>
              <td className="space-x-2">
                <button onClick={() => handleEdit(u)} className="text-yellow-500 hover:underline">✏️</button>
                <button onClick={() => handleDelete(u.id)} className="text-red-500 hover:underline">🗑️</button>
                <button onClick={() => handleToggle(u.id, u.actif)} className={`px-3 py-1 rounded ${u.actif ? 'bg-yellow-500' : 'bg-green-600'} text-white`}>{u.actif ? "Desactiver" : "Activer"}</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Utilisateurs;
