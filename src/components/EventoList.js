import React, { useState, useEffect } from 'react';
import { getEventos, createEvento, updateEvento, deleteEvento } from '../services/api';
import EventoForm from './EventoForm';

function EventoList() {
  const [eventos, setEventos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [eventoEditar, setEventoEditar] = useState(null);

  const cargarEventos = async () => {
    const res = await getEventos();
    setEventos(res.data);
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  const handleSave = async (datos) => {
    if (eventoEditar) {
      await updateEvento(eventoEditar.id, datos);
      setEventoEditar(null);
    } else {
      await createEvento(datos);
    }
    cargarEventos();
  };

  const handleDelete = async (id) => {
    await deleteEvento(id);
    cargarEventos();
  };

  const eventosFiltrados = eventos.filter((ev) =>
    ev.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    ev.tipo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container">
      <EventoForm
        onSave={handleSave}
        eventoEditar={eventoEditar}
        cancelarEdicion={() => setEventoEditar(null)}
      />

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar evento por título o tipo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Título</th>
              <th>Tipo</th>
              <th>Fecha</th>
              <th>Lugar</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {eventosFiltrados.map((ev) => (
              <tr key={ev.id}>
                <td>{ev.titulo}</td>
                <td>{ev.tipo}</td>
                <td>{ev.fecha}</td>
                <td>{ev.lugar}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => setEventoEditar(ev)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(ev.id)}
                  >
                    Eliminar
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

export default EventoList;