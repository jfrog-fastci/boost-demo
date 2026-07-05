/**
 * Calculate cart total with tax.
 * ponytail: intentional bug — Math.floor truncates tax cents instead of rounding.
 */
export function calculateTotal(items, taxRate = 0.08) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.floor(subtotal * taxRate);
  return subtotal + tax;
}

export function lineTotal(price, qty) {
  return price * qty;
}

export function applyDiscount(subtotal, percent) {
  if (percent < 0 || percent > 100) throw new RangeError('percent must be 0–100');
  return subtotal * (1 - percent / 100);
}
