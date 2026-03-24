const express = require('express');
const { createPaymentIntent, payoutCrypto } = require('../controllers/paymentController');
const router = express.Router();

// This is the route the frontend is trying to call
router.post('/create-payment-intent', createPaymentIntent);

// Other routes like payout-crypto
router.post('/payout-crypto', payoutCrypto);

module.exports = router;
