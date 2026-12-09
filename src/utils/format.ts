export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateOrderId(): string {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `MJN-${randomPart}`;
}
