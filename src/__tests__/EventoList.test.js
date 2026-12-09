import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import EventoList from '../components/EventoList';
import * as api from '../services/api';

jest.mock('../services/api');

describe('Módulo Gestión de Eventos', () => {
  const mockEventos = [
    {
      id: '1',
      titulo: 'Taller de IA para los negocios',
      tipo: 'Taller',
      fecha: '2026-12-10',
      lugar: 'Patio N°2',
    },
    {
      id: '2',
      titulo: 'Conferencia de Ciberseguridad',
      tipo: 'Conferencia',
      fecha: '2026-12-18',
      lugar: 'Auditorio A',
    },
  ];

  beforeEach(() => {
    api.getEventos.mockResolvedValue({ data: mockEventos });
    api.createEvento.mockResolvedValue({ data: {} });
  });

  test('renderiza y lista los eventos obtenidos de la API', async () => {
    render(<EventoList />);
    expect(await screen.findByText('Taller de IA para los negocios')).toBeInTheDocument();
    expect(screen.getByText('Conferencia de Ciberseguridad')).toBeInTheDocument();
  });

  test('filtra eventos mediante el buscador', async () => {
    render(<EventoList />);
    await screen.findByText('Taller de IA para los negocios');

    const inputBuscar = screen.getByPlaceholderText(/buscar evento/i);
    fireEvent.change(inputBuscar, { target: { value: 'Ciberseguridad' } });

    expect(screen.queryByText('Taller de IA para los negocios')).not.toBeInTheDocument();
    expect(screen.getByText('Conferencia de Ciberseguridad')).toBeInTheDocument();
  });

  test('permite registrar un nuevo evento', async () => {
    render(<EventoList />);
    await screen.findByText('Taller de IA para los negocios');

    fireEvent.change(screen.getByPlaceholderText(/título del evento/i), {
      target: { value: 'Seminario Web' },
    });
    fireEvent.change(screen.getByPlaceholderText(/lugar/i), {
      target: { value: 'Aula 101' },
    });
    const dateInput = document.querySelector('input[type="date"]');
    fireEvent.change(dateInput, { target: { value: '2026-12-20' } });

    fireEvent.click(screen.getByRole('button', { name: /registrar/i }));

    await waitFor(() => {
      expect(api.createEvento).toHaveBeenCalledWith({
        titulo: 'Seminario Web',
        tipo: 'Conferencia',
        fecha: '2026-12-20',
        lugar: 'Aula 101',
      });
    });
  });
});