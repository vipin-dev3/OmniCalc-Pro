import { describe, it, expect } from 'vitest';
import {
  sanitizeExpression,
  evaluateExpression,
  formatNumber,
  compileGraphFunction,
} from '../mathParser';

describe('mathParser', () => {
  describe('sanitizeExpression', () => {
    it('replaces display symbols and implicit multiplication cleanly', () => {
      expect(sanitizeExpression('2×3÷4−1')).toBe('2*3/4-1');
      expect(sanitizeExpression('2π')).toBe('2*pi');
      expect(sanitizeExpression('3(4+5)')).toBe('3*(4+5)');
      expect(sanitizeExpression('(2)(3)')).toBe('(2)*(3)');
      expect(sanitizeExpression('50%')).toBe('50*(1/100)');
      expect(sanitizeExpression('√(16)+√9')).toBe('sqrt(16)+sqrt(9)');
    });

    it('returns empty string for whitespace-only input', () => {
      expect(sanitizeExpression('   ')).toBe('');
    });
  });

  describe('evaluateExpression', () => {
    it('evaluates basic arithmetic and order of operations', () => {
      expect(evaluateExpression('2 + 3 × 4')).toEqual({
        success: true,
        value: '14',
        raw: 14,
      });
      expect(evaluateExpression('10 ÷ 4')).toEqual({
        success: true,
        value: '2.5',
        raw: 2.5,
      });
      expect(evaluateExpression('5!')).toEqual({
        success: true,
        value: '120',
        raw: 120,
      });
    });

    it('handles DEG and RAD trigonometry accurately', () => {
      expect(evaluateExpression('sin(90)', 'deg')).toEqual({
        success: true,
        value: '1',
        raw: 1,
      });
      expect(evaluateExpression('cos(180)', 'deg')).toEqual({
        success: true,
        value: '-1',
        raw: -1,
      });
      expect(evaluateExpression('sin(180)', 'deg')).toEqual({
        success: true,
        value: '0',
        raw: 0,
      });
      expect(evaluateExpression('asin(1)', 'deg').value).toBe('90');
      expect(evaluateExpression('sin(pi / 2)', 'rad').value).toBe('1');
    });

    it('reports domain and division-by-zero errors gracefully', () => {
      const tan90 = evaluateExpression('tan(90)', 'deg');
      expect(tan90.success).toBe(false);
      expect(tan90.error).toContain('Undefined');

      const asinBad = evaluateExpression('asin(2)', 'deg');
      expect(asinBad.success).toBe(false);
      expect(asinBad.error).toContain('Domain error');

      const divZero = evaluateExpression('10 / 0');
      expect(divZero.success).toBe(false);
      expect(divZero.error).toContain('Division by zero');
    });

    it('evaluates logarithms and complex roots', () => {
      expect(evaluateExpression('log10(1000)').value).toBe('3');
      expect(evaluateExpression('log2(8)').value).toBe('3');
      expect(evaluateExpression('ln(e)').value).toBe('1');
      expect(evaluateExpression('sqrt(-4)').value).toBe('2i');
    });
  });

  describe('formatNumber', () => {
    it('formats tiny and large numbers appropriately', () => {
      expect(formatNumber(0)).toBe('0');
      expect(formatNumber(1e-16)).toContain('e-');
      expect(formatNumber(3.141592653589793)).toBe('3.14159265359');
    });
  });

  describe('compileGraphFunction', () => {
    it('compiles valid functions and rejects invalid syntax', () => {
      const fn = compileGraphFunction('x^2 - 4');
      expect(fn).not.toBeNull();
      expect(fn?.(2)).toBe(0);
      expect(fn?.(0)).toBe(-4);

      const inv = compileGraphFunction('1/x');
      expect(inv?.(0)).toBeNull();

      expect(compileGraphFunction('sin((')).toBeNull();
    });
  });
});
