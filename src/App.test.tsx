import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Trek Viewer heading', () => {
  render(<App />);
  const linkElement = screen.getByText(/Trek Viewer/i);
  expect(linkElement).toBeInTheDocument();
});
