import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { ConfirmationDialogComponent } from './confirmation-dialog.component';
import '@testing-library/jest-dom';

describe('ConfirmationDialogComponent specs', () => {
  const props = {
    isOpen: true,
    onAccept: vi.fn(),
    onClose: vi.fn(),
    title: 'Test Title',
    labels: {
      closeButton: 'Cancelar',
      acceptButton: 'Aceptar'
    },
    children: '¿Estás seguro?',
  };

  it('should render title and children when isOpen is true', () => {
    render(<ConfirmationDialogComponent {...props} />);

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('¿Estás seguro?')).toBeInTheDocument();
  });

  it('should call onAccept when clicking accept button', () => {
    render(<ConfirmationDialogComponent {...props} />);

    const acceptButton = screen.getByRole('button', { name: 'Aceptar' });
    fireEvent.click(acceptButton);

    expect(props.onAccept).toHaveBeenCalledTimes(1);
  });
});
