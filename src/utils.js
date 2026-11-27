/**
 * Utility helpers for the app
 */
export const MONEY_STEP = 1000; // 1,000 Naira per click

// Convert a number into a currency string
export function formatCurrency(val) {
  return '₦' + Number(val).toLocaleString();
}
