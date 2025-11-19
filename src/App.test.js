import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Rock Paper Scissors Game', () => {
  test('renders the game title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Rock Paper Scissors/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders the initial score', () => {
    render(<App />);
    const playerScore = screen.getByText(/Player: 0/i);
    const computerScore = screen.getByText(/Computer: 0/i);
    expect(playerScore).toBeInTheDocument();
    expect(computerScore).toBeInTheDocument();
  });

  test('player can choose rock and the choice is displayed', () => {
    render(<App />);
    const rockButton = screen.getByRole('button', { name: /rock/i });
    fireEvent.click(rockButton);
    const playerChoice = screen.getByText(/Your choice: rock/i);
    expect(playerChoice).toBeInTheDocument();
  });

  test('handles a win scenario', () => {
    // Mock Math.random to always return 0 (rock) for the computer
    jest.spyOn(Math, 'random').mockReturnValue(0);

    render(<App />);
    const paperButton = screen.getByRole('button', { name: /paper/i });
    fireEvent.click(paperButton); // Player chooses paper, computer chooses rock

    const result = screen.getByText(/You win!/i);
    expect(result).toBeInTheDocument();

    const playerScore = screen.getByText(/Player: 1/i);
    expect(playerScore).toBeInTheDocument();

    // Restore the original Math.random
    Math.random.mockRestore();
  });

  test('handles a lose scenario', () => {
    // Mock Math.random to always return 0 (rock) for the computer
    jest.spyOn(Math, 'random').mockReturnValue(0);

    render(<App />);
    const scissorsButton = screen.getByRole('button', { name: /scissors/i });
    fireEvent.click(scissorsButton); // Player chooses scissors, computer chooses rock

    const result = screen.getByText(/You lose!/i);
    expect(result).toBeInTheDocument();

    const computerScore = screen.getByText(/Computer: 1/i);
    expect(computerScore).toBeInTheDocument();

    // Restore the original Math.random
    Math.random.mockRestore();
  });

    test('handles a draw scenario', () => {
    // Mock Math.random to always return 0 (rock) for the computer
    jest.spyOn(Math, 'random').mockReturnValue(0);

    render(<App />);
    const rockButton = screen.getByRole('button', { name: /rock/i });
    fireEvent.click(rockButton); // Player chooses rock, computer chooses rock

    const result = screen.getByText(/It's a draw!/i);
    expect(result).toBeInTheDocument();

    const playerScore = screen.getByText(/Player: 0/i);
    expect(playerScore).toBeInTheDocument();
    const computerScore = screen.getByText(/Computer: 0/i);
    expect(computerScore).toBeInTheDocument();

    // Restore the original Math.random
    Math.random.mockRestore();
  });
});
