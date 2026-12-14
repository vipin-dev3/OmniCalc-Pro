import { describe, it, expect } from 'vitest';
import {
  clampToWordSize,
  formatBases,
  parseFromBase,
  toggleBit,
  isBitSet,
  performBitwiseOp,
} from '../bitwiseHelper';

describe('bitwiseHelper', () => {
  it('clamps values to byte, word, dword, and qword sizes', () => {
    expect(clampToWordSize(0x1ffn, 'byte')).toBe(0xffn);
    expect(clampToWordSize(0x1ffffn, 'word')).toBe(0xffffn);
    expect(clampToWordSize(0x1ffffffffn, 'dword')).toBe(0xffffffffn);
    expect(clampToWordSize(0xffffffffffffffffn, 'qword')).toBe(0xffffffffffffffffn);
  });

  it('formats unsigned and signed two-complement bases', () => {
    expect(formatBases(255n, 'byte', false)).toEqual({
      hex: 'FF',
      dec: '255',
      oct: '377',
      bin: '11111111',
    });

    expect(formatBases(255n, 'byte', true)).toEqual({
      hex: 'FF',
      dec: '-1',
      oct: '377',
      bin: '11111111',
    });
  });

  it('parses HEX, DEC, OCT, and BIN inputs safely', () => {
    expect(parseFromBase('FF', 'HEX', 'byte')).toBe(255n);
    expect(parseFromBase('42', 'DEC', 'byte')).toBe(42n);
    expect(parseFromBase('10', 'OCT', 'byte')).toBe(8n);
    expect(parseFromBase('1010', 'BIN', 'byte')).toBe(10n);
    expect(parseFromBase('invalid', 'DEC', 'byte')).toBe(0n);
  });

  it('toggles and inspects individual bits', () => {
    const toggled = toggleBit(0n, 3, 'byte');
    expect(toggled).toBe(8n);
    expect(isBitSet(toggled, 3)).toBe(true);
    expect(isBitSet(toggled, 2)).toBe(false);
    expect(toggleBit(toggled, 3, 'byte')).toBe(0n);
  });

  it('performs bitwise, shift, and rotate operations', () => {
    expect(performBitwiseOp('AND', 0b1100n, 0b1010n, 'byte')).toBe(0b1000n);
    expect(performBitwiseOp('OR', 0b1100n, 0b1010n, 'byte')).toBe(0b1110n);
    expect(performBitwiseOp('XOR', 0b1100n, 0b1010n, 'byte')).toBe(0b0110n);
    expect(performBitwiseOp('NOT', 0b00001111n, 0n, 'byte')).toBe(0b11110000n);
    expect(performBitwiseOp('NAND', 0xffn, 0xffn, 'byte')).toBe(0n);
    expect(performBitwiseOp('NOR', 0n, 0n, 'byte')).toBe(0xffn);
    expect(performBitwiseOp('SHL', 0b00000001n, 3n, 'byte')).toBe(0b00001000n);
    expect(performBitwiseOp('SHR', 0b00001000n, 3n, 'byte')).toBe(0b00000001n);
    expect(performBitwiseOp('ROL', 0b10000001n, 1n, 'byte')).toBe(0b00000011n);
    expect(performBitwiseOp('ROR', 0b00000011n, 1n, 'byte')).toBe(0b10000001n);
  });
});
