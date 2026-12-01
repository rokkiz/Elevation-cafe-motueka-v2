/**
 * Format NZD currency cleanly: $25 or $14.50
 */
export function formatNZD(amount: number): string {
  const isWhole = Math.abs(amount - Math.round(amount)) < 0.001;
  return isWhole ? `$${Math.round(amount)}` : `$${amount.toFixed(2)}`;
}

export function getDishPriceDisplay(price?: number, variants?: { label: string; price: number }[]): string {
  if (variants && variants.length > 0) {
    const prices = variants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    if (min === max) return formatNZD(min);
    return `${formatNZD(min)} – ${formatNZD(max)}`;
  }
  return price !== undefined ? formatNZD(price) : '';
}
