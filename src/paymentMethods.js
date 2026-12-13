const PAYEE_VPA = 'afterglow@ptyes';
const PAYEE_NAME = 'Prashant';

function encodeBase64Utf8(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

export function createUpiPaymentLinks({ method, amount, transactionId }) {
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
  const anyUpiApp = `upi://pay?${params.toString()}`;

  if (method === 'paytm') {
    const paytmParams = new URLSearchParams({
      pa: PAYEE_VPA,
      pn: PAYEE_NAME,
      am: value.toFixed(2),
      cu: 'INR',
      tn: `TXN-${transactionId}`,
      tr: transactionId,
      mc: '',
      featuretype: 'money_transfer',
    });
    return {
      app: `paytmmp://cash_wallet?${paytmParams.toString()}`,
      anyUpiApp,
    };
  }

  if (method === 'phonepe') {
    const payload = {
      p2pPaymentCheckoutParams: {
        checkoutType: 'COLLECT',
        initialAmount: Math.round(value * 100),
        note: { type: 'text', message: String(transactionId) },
        supportedInstruments: -1,
      },
      contact: {
        type: 'EXTERNAL_MERCHANT',
        name: PAYEE_NAME,
        vpa: PAYEE_VPA,
      },
    };
    const data = encodeBase64Utf8(JSON.stringify(payload));
    const nativeParams = new URLSearchParams({ data, id: 'p2ppayment' });
    return { app: `phonepe://native?${nativeParams.toString()}`, anyUpiApp };
  }

  if (method === 'upi') {
    return { app: anyUpiApp, anyUpiApp };
  }

  throw new Error('Invalid payment method');
}
