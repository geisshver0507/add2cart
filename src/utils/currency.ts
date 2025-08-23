export function formatKRW(amount: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactKRW(amount: number): string {
  if (amount >= 1000000000) {
    return `₩${(amount / 1000000000).toFixed(1)}B`;
  } else if (amount >= 1000000) {
    return `₩${(amount / 1000000).toFixed(1)}M`;
  } else if (amount >= 1000) {
    return `₩${(amount / 1000).toFixed(0)}K`;
  }
  return `₩${amount.toLocaleString()}`;
}

export function convertToKRW(amount: number): number {
  // All prices are already stored in KRW, no conversion needed
  return amount;
}
