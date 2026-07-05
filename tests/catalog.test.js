import { describe, expect, it } from 'vitest';
import { isInStock, reserve, release, totalUnits, lowStockSkus } from '../src/inventory.js';

const SKUS = [
  'SKU-001', 'SKU-002', 'SKU-003', 'SKU-004', 'SKU-005',
  'SKU-006', 'SKU-007', 'SKU-008', 'SKU-009', 'SKU-010',
  'SKU-011', 'SKU-012', 'SKU-013', 'SKU-014', 'SKU-015',
  'SKU-016', 'SKU-017', 'SKU-018', 'SKU-019', 'SKU-020',
  'SKU-021', 'SKU-022', 'SKU-023', 'SKU-024', 'SKU-025',
  'SKU-026', 'SKU-027', 'SKU-028', 'SKU-029', 'SKU-030',
  'SKU-031', 'SKU-032', 'SKU-033', 'SKU-034', 'SKU-035',
  'SKU-036', 'SKU-037', 'SKU-038', 'SKU-039', 'SKU-040',
];

describe('catalog stock checks', () => {
  for (const sku of SKUS) {
    it(`${sku} reports in stock when quantity is positive`, () => {
      expect(isInStock(sku, { [sku]: 12 })).toBe(true);
    });
    it(`${sku} reports out of stock when quantity is zero`, () => {
      expect(isInStock(sku, { [sku]: 0 })).toBe(false);
    });
    it(`${sku} reserve one unit succeeds`, () => {
      const stock = { [sku]: 5 };
      const r = reserve(sku, 1, stock);
      expect(r.ok).toBe(true);
      expect(stock[sku]).toBe(4);
    });
    it(`${sku} release restocks correctly`, () => {
      const stock = { [sku]: 2 };
      release(sku, 3, stock);
      expect(stock[sku]).toBe(5);
    });
  }
});

describe('warehouse rollups', () => {
  it('counts units across full catalog', () => {
    const stock = Object.fromEntries(SKUS.map((s, i) => [s, i + 1]));
    expect(totalUnits(stock)).toBe(SKUS.reduce((n, _, i) => n + i + 1, 0));
  });

  for (let threshold = 1; threshold <= 5; threshold++) {
    it(`low stock at threshold ${threshold}`, () => {
      const stock = { LOW: threshold, HIGH: threshold + 10 };
      const low = lowStockSkus(stock, threshold);
      expect(low).toContain('LOW');
      expect(low).not.toContain('HIGH');
    });
  }
});
