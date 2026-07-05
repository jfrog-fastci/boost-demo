import { describe, expect, it, beforeEach } from 'vitest';
import { isInStock, reserve, release, totalUnits, lowStockSkus } from '../src/inventory.js';

describe('isInStock', () => {
  it('returns true when qty positive', () => {
    expect(isInStock('SKU-1', { 'SKU-1': 3 })).toBe(true);
  });
  it('returns false when qty zero', () => {
    expect(isInStock('SKU-1', { 'SKU-1': 0 })).toBe(false);
  });
  it('returns false for unknown sku', () => {
    expect(isInStock('MISSING', { 'SKU-1': 5 })).toBe(false);
  });
});

describe('reserve', () => {
  let stock;
  beforeEach(() => {
    stock = { A: 10, B: 2, C: 0 };
  });

  it('decrements available units', () => {
    const r = reserve('A', 3, stock);
    expect(r.ok).toBe(true);
    expect(stock.A).toBe(7);
  });
  it('refuses when insufficient', () => {
    const r = reserve('B', 5, stock);
    expect(r.ok).toBe(false);
    expect(r.remaining).toBe(2);
    expect(stock.B).toBe(2);
  });
  it('refuses zero stock sku', () => {
    expect(reserve('C', 1, stock).ok).toBe(false);
  });
  it('allows exact remaining', () => {
    const r = reserve('B', 2, stock);
    expect(r.ok).toBe(true);
    expect(stock.B).toBe(0);
  });
});

describe('release', () => {
  it('adds units back', () => {
    const stock = { A: 1 };
    expect(release('A', 4, stock)).toBe(5);
  });
  it('creates sku if missing', () => {
    const stock = {};
    expect(release('NEW', 2, stock)).toBe(2);
  });
});

describe('totalUnits', () => {
  it('sums all skus', () => {
    expect(totalUnits({ A: 3, B: 7, C: 0 })).toBe(10);
  });
  it('empty warehouse is zero', () => {
    expect(totalUnits({})).toBe(0);
  });
});

describe('lowStockSkus', () => {
  it('lists skus at or below threshold', () => {
    const stock = { A: 10, B: 3, C: 5, D: 0 };
    expect(lowStockSkus(stock, 5).sort()).toEqual(['B', 'C', 'D']);
  });
  it('respects custom threshold', () => {
    const stock = { A: 2, B: 8 };
    expect(lowStockSkus(stock, 2)).toEqual(['A']);
  });
  it('none when all above threshold', () => {
    expect(lowStockSkus({ A: 100, B: 50 }, 5)).toEqual([]);
  });
});

describe('warehouse scenarios', () => {
  it('fulfills multi-sku order', () => {
    const stock = { SHIRT: 20, HAT: 15 };
    expect(reserve('SHIRT', 2, stock).ok).toBe(true);
    expect(reserve('HAT', 1, stock).ok).toBe(true);
    expect(totalUnits(stock)).toBe(32);
  });
  it('handles cancel and restock', () => {
    const stock = { MUG: 5 };
    reserve('MUG', 2, stock);
    release('MUG', 2, stock);
    expect(stock.MUG).toBe(5);
  });
  it('tracks seasonal sku', () => {
    const stock = { WINTER: 100 };
    reserve('WINTER', 40, stock);
    expect(isInStock('WINTER', stock)).toBe(true);
  });
  it('flags replenishment', () => {
    const stock = { PAPER: 4, INK: 12 };
    expect(lowStockSkus(stock)).toContain('PAPER');
    expect(lowStockSkus(stock)).not.toContain('INK');
  });
  it('parallel reservations on different skus', () => {
    const stock = { X: 10, Y: 10, Z: 10 };
    reserve('X', 3, stock);
    reserve('Y', 7, stock);
    reserve('Z', 1, stock);
    expect(totalUnits(stock)).toBe(19);
  });
  it('unknown sku reserve fails cleanly', () => {
    const stock = {};
    const r = reserve('GHOST', 1, stock);
    expect(r.ok).toBe(false);
    expect(r.remaining).toBe(0);
  });
});
