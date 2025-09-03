import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Navbar } from './Navbar';

describe('Navbar Component', () => {
  it('Should show on the screen', () => {
    render(<Navbar />);
    expect(screen.getByText('Navbar')).toBeInTheDocument();
  });
});
