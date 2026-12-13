const PAYEE_VPA = 'afterglow@upi';
const PAYEE_NAME = 'Rahul';

export function createUpiPaymentLink({ amount, transactionId }) {
  const value = Number(amount);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error('Invalid payment amount');
  }
  if (!transactionId) {
    throw new Error('Transaction ID required');
  }

  const params = new URLSearchParams({
    pa: PAYEE_VPA,
    pn: PAYEE_NAME,
    tr: transactionId,
    tn: `Order ${transactionId}`,
    am: value.toFixed(2),
    cu: 'INR',
  });
  return `upi://pay?${params.toString()}`;
}
