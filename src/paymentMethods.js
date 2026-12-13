const PAYEE_VPA = 'afterglow@upi';
const PAYEE_NAME = 'Rahul';

export function createUpiPaymentLink({ transactionId }) {
  if (!transactionId) {
    throw new Error('Transaction ID required');
  }

  const params = new URLSearchParams({
    pa: PAYEE_VPA,
    pn: PAYEE_NAME,
    tr: transactionId,
    tn: `Order ${transactionId}`,
    cu: 'INR',
  });
  return `upi://pay?${params.toString()}`;
}
