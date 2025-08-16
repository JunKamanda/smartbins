// src/services/tourneeServices.js
import axios from 'axios';

const API = 'http://localhost:5000/api/tournees';

export const getTournees = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const createTournee = async (data) => {
  const res = await axios.post(API, data);
  return res.data;
};

export const deleteTournee = async (id) => {
  return axios.delete(`http://localhost:5000/api/tournees/${id}`);
};

export const terminerTournee = async (id) => {
  return axios.put(`http://localhost:5000/api/tournees/${id}/statut`, {
    statut: 'TERMINEE'
  });
};