import { render, screen } from '@testing-library/react';
import { RouterProvider } from 'react-router-dom';
import { createTestRouter } from './router';

describe('app routing scaffold', () => {
  it('renders the ticket list route', () => {
    const router = createTestRouter(['/']);

    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { name: 'Ticket list' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View details' })).toBeInTheDocument();
  });
});
