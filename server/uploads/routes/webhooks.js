// server/routes/webhooks.js (replace previous with this)
const express = require("express");
const router = express.Router();
const bodyParser = require("body-parser");
const { stripe } = require("../services/stripeService");
const Order = require("../models/Order");
const { sendMail } = require("../services/mailer");
const { generateInvoicePdf } = require("../services/invoiceService");

// router endpoint expects raw body; mount accordingly in server.js
router.post("/", bodyParser.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed.", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    // Payment Intent succeeded (one-off PaymentIntent)
    if (event.type === "payment_intent.succeeded") {
      const pi = event.data.object;
      const order = await Order.findOneAndUpdate({ stripePaymentIntentId: pi.id }, {
        status: "paid",
        amount: (pi.amount_received || pi.amount) / 100,
        currency: pi.currency
      }, { new: true });

      // Generate invoice and email
      if (order && order.customerEmail) {
        const pdfBuffer = await generateInvoicePdf({ order });
        await sendMail({
          to: order.customerEmail,
          subject: `Receipt for payment ${order._id}`,
          html: `<p>Thanks for your payment of ${(order.amount).toFixed(2)} ${order.currency.toUpperCase()}</p>`,
          attachments: [{ filename: `invoice-${order._id}.pdf`, content: pdfBuffer }]
        });
      }
    }

    // Checkout session completed (could be one-time or subscription)
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      // Update matching order
      await Order.findOneAndUpdate({ stripeSessionId: session.id }, {
        status: "paid",
        stripePaymentIntentId: session.payment_intent,
        amount: (session.amount_total || 0) / 100,
        currency: session.currency
      }, { new: true });

      // Optionally email invoice for checkout sessions (one-time)
      const order = await Order.findOne({ stripeSessionId: session.id });
      if (order && order.customerEmail) {
        const pdfBuffer = await generateInvoicePdf({ order });
        await sendMail({
          to: order.customerEmail,
          subject: `Receipt for your order ${order._id}`,
          html: `<p>Thanks — your order was completed.</p>`,
          attachments: [{ filename: `invoice-${order._id}.pdf`, content: pdfBuffer }]
        });
      }
    }

    // Invoice payment succeeded (for subscriptions recurring invoices)
    if (event.type === "invoice.payment_succeeded") {
      const invoice = event.data.object;
      // You could create an Order entry for this invoice or update user subscription status
      // Find order by metadata if you set it; otherwise create a new order record
      const newOrder = await Order.create({
        customerEmail: invoice.customer_email || invoice.customer,
        stripePaymentIntentId: invoice.payment_intent,
        amount: (invoice.amount_paid || 0) / 100,
        currency: invoice.currency || "usd",
        status: "paid",
        lineItems: invoice.lines?.data?.map(li => ({ description: li.description, amount: li.amount / 100 })) || []
      });

      // generate invoice pdf and email
      const pdfBuffer = await generateInvoicePdf({ order: newOrder });
      await sendMail({
        to: newOrder.customerEmail,
        subject: `Receipt for subscription payment`,
        html: `<p>Thanks — your subscription payment succeeded.</p>`,
        attachments: [{ filename: `invoice-${newOrder._id}.pdf`, content: pdfBuffer }]
      });
    }

    res.json({ received: true });
  } catch (err) {
    console.error("webhook processing error", err);
    res.status(500).send();
  }
});

module.exports = router;
