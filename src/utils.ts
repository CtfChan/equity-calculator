export const formatCurrency = (value: number): string => {
  if (value === null || value === undefined || isNaN(value)) return '$0';
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3)
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatNumber = (value: number): string => {
  if (value === null || value === undefined || isNaN(value)) return '0';
  return value.toLocaleString('en-US');
};

export const formatPercent = (value: number): string => {
  if (value === null || value === undefined || isNaN(value)) return '0%';
  if (value < 0.01) return `${(value * 100).toFixed(4)}%`;
  if (value < 0.1) return `${(value * 100).toFixed(3)}%`;
  return `${(value * 100).toFixed(2)}%`;
};

export const parseInputValue = (value: string, defaultVal = 0): number => {
  const parsed = parseFloat(value.replace(/,/g, ''));
  return isNaN(parsed) ? defaultVal : parsed;
};
