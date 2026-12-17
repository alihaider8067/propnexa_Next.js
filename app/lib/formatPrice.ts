export function formatPrice(value?: number | null): string {
  if (value == null || isNaN(value)) return "-";

  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  const fmt = (n: number) =>
  
    String(parseFloat(n.toFixed(2)));

  if (abs >= 10_000_000) return `${sign}${fmt(abs / 10_000_000)} Crore`;
  if (abs >= 100_000) return `${sign}${fmt(abs / 100_000)} Lac`;
  if (abs >= 1_000) return `${sign}${fmt(abs / 1_000)} K`;
  return `${sign}${abs}`;
}