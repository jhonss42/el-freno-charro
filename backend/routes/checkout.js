
import { Router } from 'express';
import express from 'express';
import Stripe from 'stripe';

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/*
  POST /api/checkout/create-preference
  Crea una sesión de pago en Stripe Checkout.
  El frontend llama este endpoint y recibe la URL a donde redirigir al cliente.
*/
router.post('/create-preference', async (req, res) => {
  try {
    const { items, shippingCost } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío.' });
    }

    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'mxn',
        product_data: {
          name: `${item.productName} — ${item.variantLabel}`,
        },
        unit_amount: Math.round(Number(item.price) * 100), // Stripe usa centavos
      },
      quantity: Number(item.qty),
    }));

    if (shippingCost && Number(shippingCost) > 0) {
      lineItems.push({
        price_data: {
          currency: 'mxn',
          product_data: { name: 'Envío estimado' },
          unit_amount: Math.round(Number(shippingCost) * 100),
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/gracias.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/index.html`,
    });

    res.json({ checkoutUrl: session.url });
  } catch (err) {
    console.error('Error creando sesión de pago:', err.message);
    res.status(500).json({ error: 'No se pudo iniciar el pago.' });
  }
});

/*
  POST /api/checkout/webhook
  Stripe llama aquí cuando un pago se completa. En producción aquí
  actualizarías tu base de datos de pedidos.
  Configúralo en tu panel de Stripe → Developers → Webhooks.
*/
router.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  console.log('Webhook de Stripe recibido');
  res.sendStatus(200);
});

export default router;