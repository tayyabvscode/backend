const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_FILE = path.join(__dirname, '..', 'data', 'orders.json');

function readOrders() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function saveOrders(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2));
}

// POST /orders - create order record
router.post('/', (req, res) => {
  const { items, total, currency, paymentIntentId } = req.body;
  if (!items || !Array.isArray(items)) return res.status(400).json({ error: 'items required' });

  const orders = readOrders();
  const order = {
    id: uuidv4(),
    items,
    total,
    currency,
    paymentIntentId: paymentIntentId || null,
    createdAt: new Date().toISOString(),
    status: 'created'
  };
  orders.push(order);
  saveOrders(orders);
  res.status(201).json(order);
});

// GET /orders - list orders (for debugging/demo)
router.get('/', (req, res) => {
  const orders = readOrders();
  res.json(orders);
});

module.exports = router;
