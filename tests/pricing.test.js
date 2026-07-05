import { describe, expect, it } from 'vitest';
import { applyDiscount, calculateTotal, lineTotal } from '../src/pricing.js';

describe('lineTotal', () => {
  it('multiplies price by quantity', () => {
    expect(lineTotal(10, 3)).toBe(30);
  });
  it('handles zero quantity', () => {
    expect(lineTotal(99, 0)).toBe(0);
  });
  it('handles fractional price', () => {
    expect(lineTotal(2.5, 4)).toBe(10);
  });
});

describe('applyDiscount', () => {
  it('applies ten percent off', () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });
  it('applies fifty percent off', () => {
    expect(applyDiscount(200, 50)).toBe(100);
  });
  it('rejects negative percent', () => {
    expect(() => applyDiscount(100, -1)).toThrow(RangeError);
  });
  it('rejects percent over 100', () => {
    expect(() => applyDiscount(100, 101)).toThrow(RangeError);
  });
});

describe('calculateTotal tax rounding', () => {
  // Expected tax uses Math.round(subtotal * rate) — bug uses Math.floor.
  function expectedTotal(subtotal, rate = 0.08) {
    return subtotal + Math.round(subtotal * rate);
  }

  const cases = [
    { label: 'small cart', items: [{ price: 500, qty: 1 }] },
    { label: 'two line items', items: [{ price: 300, qty: 2 }, { price: 150, qty: 1 }] },
    { label: 'bulk qty', items: [{ price: 99, qty: 10 }] },
    { label: 'edge 1262 cents subtotal', items: [{ price: 631, qty: 2 }] },
    { label: 'edge 1270 cents subtotal', items: [{ price: 635, qty: 2 }] },
    { label: 'edge 1338 cents subtotal', items: [{ price: 669, qty: 2 }] },
    { label: 'edge 1413 cents subtotal', items: [{ price: 471, qty: 3 }] },
    { label: 'edge 1498 cents subtotal', items: [{ price: 749, qty: 2 }] },
    { label: 'edge 1563 cents subtotal', items: [{ price: 521, qty: 3 }] },
    { label: 'edge 1625 cents subtotal', items: [{ price: 325, qty: 5 }] },
    { label: 'edge 1712 cents subtotal', items: [{ price: 856, qty: 2 }] },
    { label: 'edge 1788 cents subtotal', items: [{ price: 894, qty: 2 }] },
    { label: 'edge 1863 cents subtotal', items: [{ price: 621, qty: 3 }] },
    { label: 'edge 1948 cents subtotal', items: [{ price: 974, qty: 2 }] },
    { label: 'edge 2012 cents subtotal', items: [{ price: 503, qty: 4 }] },
    { label: 'mixed catalog', items: [{ price: 1299, qty: 1 }, { price: 49, qty: 3 }] },
    { label: 'subscription bundle', items: [{ price: 2400, qty: 1 }, { price: 100, qty: 2 }] },
    { label: 'promo stack', items: [{ price: 799, qty: 2 }, { price: 199, qty: 1 }] },
    { label: 'wholesale', items: [{ price: 45, qty: 50 }] },
    { label: 'single cheap item', items: [{ price: 99, qty: 1 }] },
    { label: 'premium sku', items: [{ price: 4999, qty: 1 }] },
    { label: 'three skew lines', items: [{ price: 220, qty: 1 }, { price: 330, qty: 2 }, { price: 110, qty: 4 }] },
    { label: 'gift wrap add-on', items: [{ price: 850, qty: 1 }, { price: 5, qty: 1 }] },
    { label: 'clearance pair', items: [{ price: 124, qty: 2 }, { price: 376, qty: 1 }] },
    { label: 'loyalty tier cart', items: [{ price: 1500, qty: 1 }, { price: 250, qty: 2 }] },
    { label: 'marketplace mix', items: [{ price: 675, qty: 3 }, { price: 125, qty: 1 }] },
    { label: 'flash sale', items: [{ price: 399, qty: 4 }] },
    { label: 'returns adjusted', items: [{ price: 560, qty: 2 }, { price: 140, qty: 1 }] },
  ];

  for (const { label, items } of cases) {
    it(`totals ${label} with correct tax`, () => {
      const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
      expect(calculateTotal(items)).toBe(expectedTotal(subtotal));
    });
  }

  it('empty cart is zero', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('custom tax rate eight percent default', () => {
    const items = [{ price: 1000, qty: 1 }];
    expect(calculateTotal(items)).toBe(1000 + Math.round(80));
  });

  it('custom tax rate ten percent', () => {
    const items = [{ price: 1262, qty: 1 }];
    expect(calculateTotal(items, 0.1)).toBe(1262 + Math.round(126.2));
  });
});
