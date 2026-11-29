import { Printer } from '@capgo/capacitor-printer';

// Called after a sale is completed. Android opens its native print screen,
// where the user can select "Save as PDF".
window.printInvoiceNative = async function (jobName) {
  await Printer.printWebView({ name: jobName || 'Invoice' });
};
