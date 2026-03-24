const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const axios = require('axios');

// Create PaymentIntent
const createPaymentIntent = async (req, res) => {
  const { amount } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Convert USD to cents
      currency: 'usd',
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Define the payoutCrypto function (you were missing this)
const payoutCrypto = async (req, res) => {
  const { amount, cryptoAddress } = req.body;

  // Example conversion: Convert USD to ETH (simple rate; you can use a dynamic API for real rates)
  const usdToEthRate = 0.00063; // Example: 1 USD = 0.00063 ETH (update with a real conversion API)
  const ethAmount = amount * usdToEthRate;

  try {
    // Example: Use an API to initiate the crypto payout (e.g., Binance, Coinbase)
    const response = await axios.post('https://api.binance.com/api/v3/withdraw', {
      coin: 'ETH',
      amount: ethAmount,
      address: cryptoAddress,
      network: 'ETH',
    }, {
      headers: {
        'X-MBX-APIKEY': process.env.CRYPTO_API_KEY,
      }
    });

    // Respond to the frontend with success
    res.json({ success: true, message: 'Crypto payout initiated successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error processing payout.', error });
  }
};

// Export both functions
module.exports = { createPaymentIntent, payoutCrypto };
