import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PageDesignerPage from '../PageDesignerPage';

describe('PageDesignerPage', () => {
  it('shows an empty canvas and component toolbox', () => {
    render(<PageDesignerPage />);
    expect(screen.getByRole('heading', { name: 'Page Designer' })).toBeInTheDocument();
    expect(screen.getByText(/content canvas is empty/i)).toBeInTheDocument();
  });

  it('adds a heading block to the canvas', () => {
    render(<PageDesignerPage />);
    fireEvent.click(screen.getByRole('button', { name: /Heading/ }));
    expect(screen.getByRole('heading', { name: 'Your heading' })).toBeInTheDocument();
    expect(screen.getByText('Properties')).toBeInTheDocument();
  });
});
