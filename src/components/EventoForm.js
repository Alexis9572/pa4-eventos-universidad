import React, { useState, useEffect } from 'react';

function EventoForm({ onSave, eventoEditar, cancelarEdicion }) {
  const [titulo, setTitulo] = useState('');
  const [tipo, setTipo] = useState('Conferencia');
  const [fecha, setFecha] = useState('');
  const [lugar, setLugar] = useState('');

  useEffect(() => {
    if (eventoEditar) {
      setTitulo(eventoEditar.titulo);
      setTipo(eventoEditar.tipo);
      setFecha(eventoEditar.fecha);
      setLugar(eventoEditar.lugar);
    } else {
      limpiar();
    }
  }, [eventoEditar]);

  const limpiar = () => {
    setTitulo('');
    setTipo('Conferencia');
    setFecha('');
    setLugar('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ titulo, tipo, fecha, lugar });
    limpiar();
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4">
      <h5>{eventoEditar ? 'Actualizar Evento' : 'Registrar Evento'}</h5>
      <div className="row g-2">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Título del evento"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </div>
        <div className="col-md-2">
          <select className="form-select" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
          </select>
        </div>
        <div className="col-md-3">
          <input
            type="date"
            className="form-control"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Lugar"
            value={lugar}
            onChange={(e) => setLugar(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="mt-3">
        <button type="submit" className="btn btn-success me-2">
          {eventoEditar ? 'Actualizar' : 'Registrar'}
        </button>
        {eventoEditar && (
          <button type="button" className="btn btn-secondary" onClick={cancelarEdicion}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default EventoForm;