export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPrice = (price, type = 'daily') => {
  switch (type) {
    case 'daily':
      return `${formatCurrency(price)}/day`;
    case 'weekly':
      return `${formatCurrency(price)}/week`;
    case 'monthly':
      return `${formatCurrency(price)}/month`;
    case 'hourly':
      return `${formatCurrency(price)}/hour`;
    default:
      return formatCurrency(price);
  }
};