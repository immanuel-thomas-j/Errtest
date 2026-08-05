function processTransaction(transaction) {
  console.log("Processing transaction...");
  if (!transaction) {
    throw new Error("Invalid payload: transaction object is required");
  }
  const amount = transaction.amount;
  const currency = transaction.currency || 'USD';
  return chargeCard(amount);
}