import { render, screen } from '@testing-library/react';
import App from './App';

test('renders DIT branding and feed composer', async () => {
  render(<App />);
  expect(screen.getByText('DIT')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Trumpet your thoughts...')).toBeInTheDocument();
  expect(await screen.findByText('No posts yet. Be the first to say something!')).toBeInTheDocument();
});
