export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

export function formatDimensions(width: number, height: number, depth: number, unit: 'cm' | 'inches'): string {
  return `${width}×${height}×${depth} ${unit}`;
}
