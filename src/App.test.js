import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the CloudOps Todo List', () => {
  render(<App />);
  expect(screen.getByText(/cloudops todo list/i)).toBeInTheDocument();
});
