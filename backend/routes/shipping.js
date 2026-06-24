import { Router } from 'express';

const router = Router();

/*
  POST /api/shipping/quote

  Esta es una cotización ESTIMADA (base + por kilo) para que el
  carrito funcione end-to-end mientras consigues acceso a un
  agregador de paquetería real.

  Cuando tengas cuenta en Skydropx, Envia.com o Mienvio.mx,
  sustituye el cálculo de abajo por una llamada a su API, usando
  el código postal de origen (tu taller/almacén), el código postal
  del cliente y el peso total del paquete. Documentación típica:
    - Skydropx: https://docs.skydropx.com/
    - Envia.com: https://envia.com/developers

  Body esperado:
  { "postalCode": "72000", "weightKg": 1.6 }
*/
router.post('/quote', async (req, res) => {
  const { postalCode, weightKg } = req.body;

  if (!postalCode || !weightKg) {
    return res.status(400).json({ error: 'Faltan código postal o peso del paquete.' });
  }

  // --- Reemplazar por llamada real a la API de paquetería ---
  const base = 120;
  const perKilo = 35;
  const estimated = Math.round(base + perKilo * Number(weightKg));
  // ------------------------------------------------------------

  res.json({
    postalCode,
    estimatedCost: estimated,
    carrier: 'Estimado — conecta Skydropx/Envia.com para tarifas reales',
    etaDays: '3-5'
  });
});

export default router;
