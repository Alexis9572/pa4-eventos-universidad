import React, { useState, useEffect } from 'react';
import { getEventos, getParticipantes, createParticipante, updateParticipante } from '../services/api';

function ParticipanteManager() {
  const [participantes, setParticipantes] = useState([]);
  const [eventos, setEventos] = useState([]);

  // Registro de participante
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [rol, setRol] = useState('Estudiante');

  // Inscripción a evento
  const [participanteId, setParticipanteId] = useState('');
  const [eventoInscribirId, setEventoInscribirId] = useState('');

  // Consulta de inscritos
  const [eventoConsultaId, setEventoConsultaId] = useState('');

  const cargarDatos = async () => {
    const [resPart, resEv] = await Promise.all([getParticipantes(), getEventos()]);
    setParticipantes(resPart.data);
    setEventos(resEv.data);
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleRegistrar = async (e) => {
    e.preventDefault();
    await createParticipante({ nombre, correo, rol, eventoId: '' });
    setNombre('');
    setCorreo('');
    setRol('Estudiante');
    cargarDatos();
  };

  const handleInscribir = async (e) => {
    e.preventDefault();
    const part = participantes.find((p) => p.id === participanteId);
    if (!part) return;
    await updateParticipante(part.id, { ...part, eventoId: eventoInscribirId });
    setParticipanteId('');
    setEventoInscribirId('');
    cargarDatos();
  };

  const inscritos = participantes.filter((p) => p.eventoId === eventoConsultaId && eventoConsultaId !== '');

  return (
    <div className="container">
      {/* 1. Registrar Participante */}
      <form onSubmit={handleRegistrar} className="card p-3 mb-4">
        <h5>Registrar Participante</h5>
        <div className="row g-2">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="email"
              className="form-control"
              placeholder="Correo institucional"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={rol} onChange={(e) => setRol(e.target.value)}>
              <option value="Estudiante">Estudiante</option>
              <option value="Docente">Docente</option>
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">Registrar</button>
          </div>
        </div>
      </form>

      {/* 2. Inscribir Participante en Evento */}
      <form onSubmit={handleInscribir} className="card p-3 mb-4">
        <h5>Inscribir Participante en Evento</h5>
        <div className="row g-2">
          <div className="col-md-5">
            <select
              className="form-select"
              value={participanteId}
              onChange={(e) => setParticipanteId(e.target.value)}
              required
            >
              <option value="">Seleccione participante...</option>
              {participantes.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre} ({p.rol})</option>
              ))}
            </select>
          </div>
          <div className="col-md-5">
            <select
              className="form-select"
              value={eventoInscribirId}
              onChange={(e) => setEventoInscribirId(e.target.value)}
              required
            >
              <option value="">Seleccione evento...</option>
              {eventos.map((ev) => (
                <option key={ev.id} value={ev.id}>{ev.titulo}</option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-success w-100">Inscribir</button>
          </div>
        </div>
      </form>

      {/* 3. Consultar Inscritos por Evento */}
      <div className="card p-3">
        <h5>Consultar Inscritos por Evento</h5>
        <select
          className="form-select mb-3"
          value={eventoConsultaId}
          onChange={(e) => setEventoConsultaId(e.target.value)}
        >
          <option value="">Seleccione un evento para ver inscritos...</option>
          {eventos.map((ev) => (
            <option key={ev.id} value={ev.id}>{ev.titulo}</option>
          ))}
        </select>

        {eventoConsultaId && (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                </tr>
              </thead>
              <tbody>
                {inscritos.length > 0 ? (
                  inscritos.map((p) => (
                    <tr key={p.id}>
                      <td>{p.nombre}</td>
                      <td>{p.correo}</td>
                      <td>{p.rol}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center">No hay participantes inscritos en este evento.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ParticipanteManager;