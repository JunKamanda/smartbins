import axios from 'axios';
const API = 'http://localhost:5000/api/utilisateurs';

export const getUtilisateurs = async () => {
  const res = await axios.get(API);
  return res.data;
};
export const setUtilisateurActif = async (id, actif) => {
  return axios.put(`${API}/${id}/actif`, {actif});
};

export const createUtilisateur = async (utilisateur) => {
  const res = await axios.post(API, utilisateur);
  return res.data;
};

export const updateUtilisateur = async (id, utilisateur) => {
  const res = await axios.put(`${API}/${id}`, utilisateur);
  return res.data;
};

export const deleteUtilisateur = async (id) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};
