def invoice_total(invoice):
    subtotal = invoice.subtotal
    tax = invoice.tax_rate * subtotal
    return subtotal + tax
