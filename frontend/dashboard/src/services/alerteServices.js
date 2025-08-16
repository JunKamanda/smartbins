import axios from 'axios';

const API = 'http://localhost:5000/api/alertes';

export const getAlertes = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const createAlerte = async (alerte) => {
  const res = await axios.post(API, alerte);
  return res.data;
};

export const deleteAlerte = async (id) => {
  return axios.delete(`http://localhost:5000/api/alertes/${id}`);
};

export const markAsTraitee = async (id) => {
  return axios.put(`http://localhost:5000/api/alertes/${id}/traiter`);
};

export const getDernieresAlertes = async () => {
  const res = await axios.get('http://localhost:5000/api/alertes?limit=2');
  return res.data;
};


