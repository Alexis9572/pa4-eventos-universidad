import axios from 'axios';

const API_URL = 'http://localhost:3001';

// Servicios de Eventos
export const getEventos = () => axios.get(`${API_URL}/eventos`);
export const createEvento = (evento) => axios.post(`${API_URL}/eventos`, evento);
export const updateEvento = (id, evento) => axios.put(`${API_URL}/eventos/${id}`, evento);
export const deleteEvento = (id) => axios.delete(`${API_URL}/eventos/${id}`);

// Servicios de Participantes
export const getParticipantes = () => axios.get(`${API_URL}/participantes`);
export const createParticipante = (participante) => axios.post(`${API_URL}/participantes`, participante);
export const updateParticipante = (id, participante) => axios.put(`${API_URL}/participantes/${id}`, participante);