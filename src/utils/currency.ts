// Korean Won currency formatter utility
export const formatKRW = (amount: number): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

// Convert USD prices to KRW (approximate rate: 1 USD = 1,300 KRW)
export const convertToKRW = (usdAmount: number): number => {
  return Math.round(usdAmount * 1300);
};
