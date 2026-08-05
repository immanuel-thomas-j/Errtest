/**
 * Payment Processor Service v2
 * Bug: Direct property access on transaction.amount without null guard
 */
function processPayment(transaction) {
  console.log("Processing payment v2...");
  const amount = transaction.amount;
  const currency = transaction.currency || 'USD';
  return { status: 'success', amount, currency };
}

module.exports = { processPayment };