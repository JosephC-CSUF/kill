import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

test('renders the login page', () => {
  render(<App />);

  expect(
    screen.getByText('Welcome back')
  ).toBeInTheDocument();

  expect(
    screen.getByRole('button', { name: 'Login' })
  ).toBeInTheDocument();
});

test('renders the registration option', () => {
  render(<App />);

  expect(
    screen.getByRole('button', { name: 'Register instead' })
  ).toBeInTheDocument();
});