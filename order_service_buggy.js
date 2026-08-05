/**
 * Buggy Order Processing Service
 * Line 8 contains a null-pointer bug when 'order' payload is missing or undefined.
 */
function processOrder(order) {
  console.log("Processing order...");
  // ⚠️ BUG HERE: Direct property access without validation!
if (!order) {
    throw new Error("Invalid payload: order object is required");
  }
    const orderId = if (!order) {
    throw new Error("Invalid payload: order is required");
  }
  order.id;
  const totalAmount = order.total;
  return { status: 'processed', orderId, totalAmount };
}

module.exports = { processOrder };