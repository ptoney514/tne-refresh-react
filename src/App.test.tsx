import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

vi.mock('./lib/auth-client', () => ({
  useSession: () => ({
    data: null,
    isPending: false,
  }),
}));

describe('App', () => {
  it('renders the welcome heading', () => {
    render(<App />);
    expect(screen.getByText('Welcome to TNE Refresh')).toBeInTheDocument();
  });

  it('shows sign in link when not authenticated', () => {
    render(<App />);
    expect(screen.getByText('Sign In')).toBeInTheDocument();
  });

  it('renders the get started button', () => {
    render(<App />);
    expect(screen.getByText('Get Started')).toBeInTheDocument();
  });
});
