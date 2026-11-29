const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

test('invoice matches ledger for HSN GST and capped coupon', () => {
  const items = [
    { id: 1, name: 'Sample rice', sku: 'RICE-01', hsn: '1006', price: 224, qty: 10 }
  ];
  const invoiceFigures = invoice.computeInvoiceFigures({ id: 1, items, coupon: 'SAVE10' });
  const ledgerFigures = pricing.computeTotals(items, 'SAVE10');

  assert.deepEqual(
    {
      invoiceGstPercent: invoiceFigures.rows[0].gstPercent,
      invoiceDiscount: invoiceFigures.discount,
      invoiceTax: invoiceFigures.tax,
      invoiceCgst: invoiceFigures.cgst,
      invoiceSgst: invoiceFigures.sgst,
      invoiceTotal: invoiceFigures.total
    },
    {
      invoiceGstPercent: 5,
      invoiceDiscount: 150,
      invoiceTax: 104.5,
      invoiceCgst: 52.25,
      invoiceSgst: 52.25,
      invoiceTotal: 2194.5
    }
  );
  assert.equal(invoiceFigures.discount, ledgerFigures.discount);
  assert.equal(invoiceFigures.total, ledgerFigures.total);
  assert.equal(invoiceFigures.tax, ledgerFigures.tax);
  assert.equal(invoiceFigures.cgst, ledgerFigures.cgst);
  assert.equal(invoiceFigures.sgst, ledgerFigures.sgst);
});

test('CURRENT BEHAVIOUR: an 18% HSN item without a coupon reconciles', () => {
  const items = [
    { id: 2, name: 'Sample tea', sku: 'TEA-01', hsn: '0902', price: 100, qty: 3 }
  ];
  const invoiceFigures = invoice.computeInvoiceFigures({ id: 2, items, coupon: '' });
  const ledgerFigures = pricing.computeTotals(items, '');

  assert.equal(invoiceFigures.rows[0].gstPercent, 18);
  assert.equal(invoiceFigures.tax, ledgerFigures.tax);
  assert.equal(invoiceFigures.total, ledgerFigures.total);
});
