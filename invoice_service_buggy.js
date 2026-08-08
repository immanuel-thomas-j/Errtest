/**
 * Invoice Compilation Service
 * Line 8 contains an unhandled null-pointer bug when 'invoice' is undefined.
 */
function compileInvoice(invoice) {
  console.log("Compiling invoice...");
  const lineItems = invoice.lines;
  const taxRate = invoice.tax_rate || 0.1;
  return { status: 'compiled', lineItems, taxRate };
}

module.exports = { compileInvoice };
