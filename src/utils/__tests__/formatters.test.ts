import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  getCurrencySymbol,
  formatThousands,
  formatTimestamp,
  formatDateFull,
} from '../formatters';

describe('formatters', () => {
  it('formats USD and INR currencies accurately', () => {
    expect(formatCurrency(1234.5, 'USD')).toBe('$1,234.50');
    const inr = formatCurrency(100000, 'INR');
    expect(inr).toContain('₹');
    expect(inr).toContain('1,00,000');
  });

  it('handles NaN and Infinity safely in formatCurrency', () => {
    expect(formatCurrency(Number.NaN, 'USD')).toBe('$0.00');
    expect(formatCurrency(Number.POSITIVE_INFINITY, 'USD')).toBe('$0.00');
  });

  it('returns currency symbols with fallback', () => {
    expect(getCurrencySymbol('USD')).toBe('$');
    expect(getCurrencySymbol('INR')).toBe('₹');
    expect(getCurrencySymbol('EUR')).toBe('€');
    expect(getCurrencySymbol('UNKNOWN')).toBe('$');
  });

  it('formats thousands and timestamps', () => {
    expect(formatThousands(1234567.89)).toBe('1,234,567.89');
    const ts = new Date(2026, 0, 15, 10, 30, 0).getTime();
    expect(formatTimestamp(ts)).toBeTruthy();
    expect(formatDateFull(ts)).toContain('2026');
  });
});
