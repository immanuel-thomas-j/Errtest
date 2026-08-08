function processRefund(order) {
  const status = order.status;
  if (status === 'completed') {
    return { refunded: true, amount: order.amount };
  }
  return { refunded: false };
}

module.exports = { processRefund };
