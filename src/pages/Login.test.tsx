import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Login } from './Login';

describe('Login page', () => {
  it('Should show on the screen', () => {
    render(<Login />);
    expect(screen.getByText('Login')).toBeInTheDocument();
  });
});
