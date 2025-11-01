export function formatNumber(num: string | number): string {
  const numStr = typeof num === "number" ? num.toString() : num;
  return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
