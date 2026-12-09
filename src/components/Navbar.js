import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/">Eventos Académicos</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Gestión de Eventos</Link>
          <Link className="nav-link" to="/participantes">Gestión de Participantes</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;