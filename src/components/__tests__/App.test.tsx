import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppContent } from '../../App';
import { ThemeProvider } from '../../context/ThemeContext';
import { SoundProvider } from '../../context/SoundContext';
import { HistoryProvider } from '../../context/HistoryContext';
import { ToastProvider } from '../../context/ToastContext';

function renderApp() {
  return render(
    <ThemeProvider>
      <SoundProvider>
        <HistoryProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </HistoryProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}

describe('OmniCalc Pro App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ rates: { USD: 1, INR: 84.0 } }),
      })
    );
  });

  it('renders header branding and performs scientific calculation via keypad', () => {
    renderApp();
    expect(screen.getAllByText(/OmniCalc/i).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /^7$/ }));
    fireEvent.click(screen.getByRole('button', { name: /^\+$/ }));
    fireEvent.click(screen.getByRole('button', { name: /^8$/ }));
    fireEvent.click(screen.getByRole('button', { name: /^=$/ }));

    expect(screen.getByText('15')).toBeInTheDocument();
  });

  it('switches across all 5 modes, themes, and opens paper tape history', async () => {
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: /Programmer/i }));
    expect(await screen.findByText(/BIT FIELD MATRIX/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Metrology & FX/i }));
    expect(await screen.findByText(/Currency & Forex Engine/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Financial & Growth/i }));
    expect(await screen.findByText(/Loan Financing Parameters/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Bill & Tip/i }));
    expect(screen.getByText(/Gratuity & Party Split/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /2D Plotter/i }));
    expect(await screen.findByText(/Plotted Mathematical Functions/i)).toBeInTheDocument();

    fireEvent.click(screen.getByTitle(/Switch Aesthetic Theme Persona/i));
    fireEvent.click(screen.getByText(/Braun ET66/i));
    expect(document.documentElement.classList.contains('theme-clean-light')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: /Tape/i }));
    expect(await screen.findByText(/CALCULATION TAPE/i)).toBeInTheDocument();
  });
});
