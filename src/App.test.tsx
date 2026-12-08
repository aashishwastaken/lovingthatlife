import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Loving That Life website', () => {
  it('renders hero, featured Health Tracker card, and ecosystem apps', () => {
    render(<App />);

    expect(screen.getByText(/Live the Life/i)).toBeInTheDocument();
    expect(screen.getByText(/One app\. Every goal\./i)).toBeInTheDocument();
    expect(screen.getAllByText(/Health Tracker/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Expense Tracker/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Calorie Counter/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Balance Tracker/i)).not.toBeInTheDocument();
  });

  it('switches Health Tracker feature tabs interactively', async () => {
    render(<App />);

    const cycleTab = screen.getByRole('tab', { name: /Period Calendar/i });
    fireEvent.click(cycleTab);

    expect(cycleTab).toHaveAttribute('aria-selected', 'true');
    expect(
      await screen.findByText(/Never shared with Circles, rankings, or Overview/i),
    ).toBeInTheDocument();
  });

  it('validates and submits the early-access waitlist modal', () => {
    render(<App />);

    fireEvent.click(screen.getAllByRole('button', { name: /Join Waitlist/i })[0]!);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reserve Early Access/i }));
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: 'aashi@lovingthatlife.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Reserve Early Access/i }));

    expect(screen.getByText(/You're on the list!/i)).toBeInTheDocument();
  });
});
