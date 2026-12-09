import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

afterEach(() => {
  document.documentElement.classList.remove('dark');
  window.localStorage.clear();
});

test('renders the hero and every navigable section', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /keerthika a/i })).toBeInTheDocument();

  ['about', 'experience', 'projects', 'skills', 'education', 'contact'].forEach((id) => {
    expect(document.getElementById(id)).not.toBeNull();
  });
});

test('shows resume content', () => {
  render(<App />);

  expect(screen.getByText(/payroll calculation system/i)).toBeInTheDocument();
  expect(screen.getAllByText(/flattrade/i).length).toBeGreaterThan(0);
});

test('mobile menu opens and closes', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
  const menu = document.getElementById('mobile-menu');
  expect(menu).not.toBeNull();
  expect(within(menu).getByRole('link', { name: /projects/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /close menu/i }));
  expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false');
});

test('theme defaults to dark and the toggle switches to light and remembers it', () => {
  render(<App />);
  expect(document.documentElement).toHaveClass('dark');

  fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
  expect(document.documentElement).not.toHaveClass('dark');
  expect(window.localStorage.getItem('theme')).toBe('light');
});

test('skills explorer switches category files', async () => {
  render(<App />);

  fireEvent.click(screen.getByRole('tab', { name: /backend\.java/i }));
  expect(screen.getByRole('tab', { name: /backend\.java/i })).toHaveAttribute('aria-selected', 'true');
  // the panel swaps in after a short exit animation
  expect(await screen.findByText('Spring Boot', { selector: 'span' })).toBeInTheDocument();
  expect(screen.getByText('Payroll REST APIs')).toBeInTheDocument();
});
