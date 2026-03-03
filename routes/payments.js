const express = require('express');
const router = express.Router();
const Stripe = require('stripe');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2022-11-15' });

// POST /create-payment-intent
router.post('/', async (req, res, next) => {
  try {
    const { amount, currency } = req.body;
    if (!amount || !currency) return res.status(400).json({ error: 'amount and currency required' });

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      // In production pass metadata about the order here
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
