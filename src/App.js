import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventoList from './components/EventoList';
import ParticipanteManager from './components/ParticipanteManager';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<EventoList />} />
        <Route path="/participantes" element={<ParticipanteManager />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;