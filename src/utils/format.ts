/**
 * Formats integer/numeric PLN values with a non-breaking thin space
 * even for 4-digit numbers (e.g. "9 000" instead of "9000").
 */
export function formatNumberPL(value: number): string {
  const rounded = Math.round(value);
  return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
}

/**
 * Calculates rounded price per square meter from total price and area.
 */
export function getPricePerM2(price: number, area: number): number {
  return area > 0 ? Math.round(price / area) : 0;
}
