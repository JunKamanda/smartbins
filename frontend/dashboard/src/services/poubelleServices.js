import axios from 'axios';

const API_URL = 'http://localhost:5000/api/poubelles';

export const getPoubelles = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const addPoubelle = async (data) => {
  const res = await axios.post('http://localhost:5000/api/poubelles', data);
  return res.data;
};

export const updatePoubelle = async (id, data) => {
  const res = await axios.put(`http://localhost:5000/api/poubelles/${id}`, data);
  return res.data;
};

export const deletePoubelle = async (id) => {
  const res = await axios.delete(`http://localhost:5000/api/poubelles/${id}`);
  return res.data;
};
