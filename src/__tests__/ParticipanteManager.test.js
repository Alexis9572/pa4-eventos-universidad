import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ParticipanteManager from '../components/ParticipanteManager';
import * as api from '../services/api';

jest.mock('../services/api');

describe('Módulo Gestión de Participantes', () => {
  const mockEventos = [
    { id: '1', titulo: 'Taller de IA para los negocios', tipo: 'Taller', fecha: '2026-12-10', lugar: 'Patio N°2' },
  ];
  const mockParticipantes = [
    { id: '1', nombre: 'Carlos Quispe', correo: 'cquispe@universidad.edu.pe', rol: 'Estudiante', eventoId: '1' },
  ];

  beforeEach(() => {
    api.getEventos.mockResolvedValue({ data: mockEventos });
    api.getParticipantes.mockResolvedValue({ data: mockParticipantes });
    api.createParticipante.mockResolvedValue({ data: {} });
  });

  test('registra un participante y consulta los inscritos por evento', async () => {
    render(<ParticipanteManager />);

    // Esperar a que carguen los datos desde la API
    await screen.findByText('Carlos Quispe (Estudiante)');

    // Seleccionar evento en el desplegable de consulta (4to select del componente)
    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[3], { target: { value: '1' } });

    expect(await screen.findByText('cquispe@universidad.edu.pe')).toBeInTheDocument();

    // Registrar nuevo participante
    fireEvent.change(screen.getByPlaceholderText(/nombre completo/i), {
      target: { value: 'Aldair Alexis' },
    });
    fireEvent.change(screen.getByPlaceholderText(/correo institucional/i), {
      target: { value: '60729584@continental.edu.pe' },
    });
    fireEvent.click(screen.getByRole('button', { name: /registrar/i }));

    await waitFor(() => {
      expect(api.createParticipante).toHaveBeenCalledWith({
        nombre: 'Aldair Alexis',
        correo: '60729584@continental.edu.pe',
        rol: 'Estudiante',
        eventoId: '',
      });
    });
  });
});