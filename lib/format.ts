/** Formats a whole-naira amount, e.g. 12500 -> ₦12,500 */
export function formatNaira(amount: number) {
  return `\u20A6${Math.round(amount).toLocaleString("en-NG")}`;
}
