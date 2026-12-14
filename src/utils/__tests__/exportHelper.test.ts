import { describe, it, expect, vi, beforeEach } from 'vitest';
import { exportHistoryAsCSV, exportHistoryAsJSON, copyTextToClipboard } from '../exportHelper';
import { HistoryItem } from '../../types/calculator';

describe('exportHelper', () => {
  const sampleHistory: HistoryItem[] = [
    {
      id: '1',
      expression: 'sin(90)',
      result: '1',
      mode: 'scientific',
      timestamp: 1700000000000,
    },
  ];

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('triggers downloads for CSV and JSON exports when history is non-empty', () => {
    const createObjectURL = vi.fn().mockReturnValue('blob:mock-url');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { ...URL, createObjectURL, revokeObjectURL });

    const clickSpy = vi.fn();
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const el = document.createElementNS('http://www.w3.org/1999/xhtml', tag);
      if (tag === 'a') {
        el.click = clickSpy;
      }
      return el as HTMLElement;
    });

    exportHistoryAsCSV(sampleHistory);
    exportHistoryAsJSON(sampleHistory);
    expect(clickSpy).toHaveBeenCalledTimes(2);
    expect(revokeObjectURL).toHaveBeenCalledTimes(2);

    exportHistoryAsCSV([]);
    exportHistoryAsJSON([]);
    expect(clickSpy).toHaveBeenCalledTimes(2);
  });

  it('copies text using navigator.clipboard when available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const ok = await copyTextToClipboard('42');
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith('42');
  });
});
