import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Home } from './Home';

describe('Home page', () => {
  it('Should show on the screen', () => {
    render(<Home />);
    expect(screen.getByText('Home')).toBeInTheDocument();
  });
});
