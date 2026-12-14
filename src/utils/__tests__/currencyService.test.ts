import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  DEFAULT_CURRENCY_RATES,
  getSavedCurrencyRates,
  getLastLiveUpdateTimestamp,
  saveCurrencyRates,
  fetchLiveExchangeRates,
} from '../currencyService';

describe('currencyService', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('falls back to default rates when localStorage is empty or invalid', () => {
    expect(getSavedCurrencyRates()).toEqual(DEFAULT_CURRENCY_RATES);
    localStorage.setItem('omni_calc_currencies', '{bad-json');
    expect(getSavedCurrencyRates()).toEqual(DEFAULT_CURRENCY_RATES);
  });

  it('saves and retrieves currency rates and timestamp', () => {
    const custom = [{ code: 'USD', name: 'US Dollar', symbol: '$', ratePerUSD: 1 }];
    saveCurrencyRates(custom, 'Mon, 14 Dec 2026 00:00:00 GMT');
    expect(getSavedCurrencyRates()).toEqual(custom);
    expect(getLastLiveUpdateTimestamp()).toBe('Mon, 14 Dec 2026 00:00:00 GMT');
  });

  it('fetches live exchange rates from primary API and persists them', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          rates: { USD: 1, INR: 84.5, EUR: 0.91 },
          time_last_update_utc: 'Mon, 14 Dec 2026 05:00:00 +0000',
        }),
      })
    );

    const res = await fetchLiveExchangeRates(DEFAULT_CURRENCY_RATES);
    expect(res.success).toBe(true);
    expect(res.rates?.find((r) => r.code === 'INR')?.ratePerUSD).toBe(84.5);
    expect(res.timestamp).toBe('Mon, 14 Dec 2026 05:00:00 +0000');
  });

  it('falls back to secondary API and returns graceful error when both fail', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('Primary down'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          rates: { USD: 1, INR: 85.1 },
          date: '2026-12-14',
        }),
      });
    vi.stubGlobal('fetch', fetchMock);

    const fallbackRes = await fetchLiveExchangeRates(DEFAULT_CURRENCY_RATES);
    expect(fallbackRes.success).toBe(true);
    expect(fallbackRes.rates?.find((r) => r.code === 'INR')?.ratePerUSD).toBe(85.1);

    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')));
    const errorRes = await fetchLiveExchangeRates(DEFAULT_CURRENCY_RATES);
    expect(errorRes.success).toBe(false);
    expect(errorRes.error).toContain('Unable to reach currency server');
  });
});
