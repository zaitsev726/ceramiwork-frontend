export const formatAmount = amount => {
  return Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumSignificantDigits: 2,
    minimumFractionDigits: 2,
    roundingPriority: 'morePrecision'
  }).format(amount);
};
