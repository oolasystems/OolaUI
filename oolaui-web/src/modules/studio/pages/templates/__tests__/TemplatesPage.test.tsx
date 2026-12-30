import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TemplatesPage from '../TemplatesPage';

describe('TemplatesPage', () => {
  it('renders the gallery and built-in templates', () => {
    render(<TemplatesPage />);
    expect(screen.getByRole('heading', { name: 'Template Gallery' })).toBeInTheDocument();
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Student Portal')).toBeInTheDocument();
  });

  it('filters templates by name', () => {
    render(<TemplatesPage />);
    fireEvent.change(screen.getByPlaceholderText('Search templates'), {
      target: { value: 'analytics' },
    });

    expect(screen.getByText('Analytics Dashboard')).toBeInTheDocument();
    expect(screen.queryByText('Student Portal')).not.toBeInTheDocument();
  });

  it('creates a template from the form', () => {
    render(<TemplatesPage />);
    fireEvent.change(screen.getByPlaceholderText('e.g. Student Portal'), {
      target: { value: 'Faculty Portal' },
    });
    const createButton = screen.getByRole('button', { name: 'Create template' });
    fireEvent.click(createButton);

    const card = screen.getByText('Faculty Portal').closest('article');
    expect(card).not.toBeNull();
    expect(within(card as HTMLElement).getByText('Web application')).toBeInTheDocument();
  });
});
