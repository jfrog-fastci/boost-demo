export function isInStock(sku, stock) {
  return (stock[sku] ?? 0) > 0;
}

export function reserve(sku, qty, stock) {
  const available = stock[sku] ?? 0;
  if (qty > available) return { ok: false, remaining: available };
  stock[sku] = available - qty;
  return { ok: true, remaining: stock[sku] };
}

export function release(sku, qty, stock) {
  stock[sku] = (stock[sku] ?? 0) + qty;
  return stock[sku];
}

export function totalUnits(stock) {
  return Object.values(stock).reduce((n, v) => n + v, 0);
}

export function lowStockSkus(stock, threshold = 5) {
  return Object.entries(stock)
    .filter(([, qty]) => qty <= threshold)
    .map(([sku]) => sku);
}
