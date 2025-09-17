// server/services/invoiceService.js
const PDFDocument = require("pdfkit");
const dayjs = require("dayjs");

function generateInvoicePdf({ order, company = { name: "My Company", address: "" } }) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: "A4", margin: 50 });
      const buffers = [];
      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", () => {
        const pdfData = Buffer.concat(buffers);
        resolve(pdfData);
      });

      // Header
      doc.fontSize(20).text(company.name, { align: "left" });
      doc.moveDown(0.5);
      doc.fontSize(10).text(company.address || "");
      doc.moveDown(1);

      // Invoice title & meta
      doc.fontSize(16).text("Invoice", { align: "right" });
      doc.fontSize(10).text(`Invoice ID: ${order._id}`, { align: "right" });
      doc.text(`Date: ${dayjs(order.createdAt).format("YYYY-MM-DD")}`, { align: "right" });
      doc.moveDown(1);

      // Bill to
      doc.fontSize(12).text("Bill To:");
      doc.fontSize(10).text(order.customerEmail || "Unknown");
      doc.moveDown(1);

      // Line items table header
      doc.fontSize(12).text("Description");
      doc.text("Amount", { align: "right" });
      doc.moveDown(0.5);
      doc.moveTo(doc.x, doc.y).lineTo(550, doc.y).stroke();

      // Items
      (order.lineItems || []).forEach(item => {
        const name = item.description || item.price_data?.product_data?.name || "Item";
        const amount = (item.price_data?.unit_amount || 0) / 100 * (item.quantity || 1);
        doc.fontSize(10).text(name, { continued: true }).text(amount.toFixed(2), { align: "right" });
      });

      doc.moveDown(1);
      doc.moveTo(doc.x, doc.y).lineTo(550, doc.y).stroke();
      doc.moveDown(0.5);

      // Totals
      doc.fontSize(12).text(`Total: ${(order.amount || 0).toFixed(2)} ${order.currency?.toUpperCase() || "USD"}`, { align: "right" });

      doc.moveDown(2);
      doc.fontSize(9).text("Thank you for your business.", { align: "center" });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { generateInvoicePdf };
