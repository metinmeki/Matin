import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the navigation links', () => {
  render(<App />);
  ['Home', 'Projects', 'Resume', 'Certifications', 'Blogs'].forEach((name) => {
    expect(screen.getByRole('link', { name })).toBeInTheDocument();
  });
});
