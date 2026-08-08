function processRefund(order) {
    const amount = order.payment.amount;
    return amount * -1;
}

module.exports = { processRefund };
