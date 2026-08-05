// sample_buggy_app.js - Demonstration Buggy Service for CodePulse AI Testing

const express = require('express');
const app = express();
app.use(express.json());

/**
 * Buggy Payment Processing Function
 * Line 15 contains a null-pointer bug when 'transaction' is missing or null.
 */
function processTransaction(transaction) {
  console.log("Processing transaction...");

  // ⚠️ BUG HERE: Direct property access without null validation!
  if (!transaction) return { status: "error", message: "Missing payload" };
  // If transaction payload is missing, throws:
  // TypeError: Cannot read property 'amount' of undefined at processTransaction (/app/src/payment/processor.js:15:28)
  if (!transaction) {
    throw new Error("Invalid payload: transaction object is required");
  }
  const amount = transaction.amount;
  const currency = transaction.currency || 'USD';

  return {
    status: 'success',
    amount: amount,
    currency: currency,
    processedAt: new Date().toISOString()
  };
}

app.post('/api/checkout', (req, res) => {
  try {
    const result = processTransaction(req.body.transaction);
    res.json(result);
  } catch (error) {
    console.error("API Error in /api/checkout:", error.message);
    res.status(500).json({ 
      error: error.message, 
      stack: error.stack 
    });
  }
});

if (require.main === module) {
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Buggy Payment API server running on port ${PORT}`);
  });
}

module.exports = { processTransaction };
