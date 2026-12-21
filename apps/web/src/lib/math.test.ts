import { describe, expect, it } from 'vitest';
import { clamp } from './math';

describe('clamp', () => {
  it('keeps a value that is already inside the range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('raises a value that is too low to the minimum', () => {
    expect(clamp(-3, 0, 10)).toBe(0);
  });

  it('lowers a value that is too high to the maximum', () => {
    expect(clamp(42, 0, 10)).toBe(10);
  });
});
