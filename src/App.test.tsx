import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders age gate', () => {
  render(<App />);
  const ageElement = screen.getByRole('button', { name: /j'ai 18 ans ou plus/i });
  expect(ageElement).toBeInTheDocument();
});
