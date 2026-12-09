import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

afterEach(() => {
  document.documentElement.removeAttribute('data-theme');
  window.localStorage.clear();
});

test('renders the hero and every navigable section', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /keerthika a/i })).toBeInTheDocument();
  ['about', 'experience', 'skills', 'projects', 'education', 'contact'].forEach((id) => {
    expect(document.getElementById(id)).not.toBeNull();
  });
});

test('shows resume content', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Software Engineer Trainee' })).toBeInTheDocument();
  expect(screen.getAllByText('Flattrade').length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: /payroll calculation system/i })).toBeInTheDocument();
  expect(screen.getByText('CGPA 8.3')).toBeInTheDocument();
  expect(screen.getByText(/besant technologies/i)).toBeInTheDocument();
});

test('mobile menu opens and closes', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
  expect(within(document.getElementById('mobile-menu')).getByRole('link', { name: /projects/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /close menu/i }));
  expect(document.getElementById('mobile-menu')).toBeNull();
});

test('shows every skill category and each project flow', () => {
  render(<App />);

  ['Languages', 'Core Java', 'Backend', 'Databases', 'Frontend', 'Tools', 'Concepts'].forEach((name) => {
    expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
  });
  expect(screen.getByText('Spring Boot REST API')).toBeInTheDocument();
  expect(screen.getByText('Matched against client database')).toBeInTheDocument();
});

test('theme toggle switches to light and remembers it', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /switch to light theme/i }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(window.localStorage.getItem('theme')).toBe('light');
});

test('contact form builds a prefilled email', () => {
  render(<App />);
  const original = window.location;
  delete window.location;
  window.location = { href: '' };

  fireEvent.change(screen.getByLabelText('"name"'), { target: { value: 'Asha' } });
  fireEvent.change(screen.getByLabelText('"company"'), { target: { value: 'Acme' } });
  fireEvent.change(screen.getByLabelText('"message"'), { target: { value: 'We have a Java opening.' } });
  fireEvent.click(screen.getByRole('button', { name: /send request/i }));

  expect(window.location.href).toMatch(/^mailto:keerthikaananthan1@gmail\.com\?subject=/);
  expect(decodeURIComponent(window.location.href)).toContain('Asha, Acme');
  window.location = original;
});
