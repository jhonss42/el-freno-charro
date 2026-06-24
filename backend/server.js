import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import checkoutRoutes from './routes/checkout.js';
import shippingRoutes from './routes/shipping.js';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

app.use('/api/checkout', checkoutRoutes);
app.use('/api/shipping', shippingRoutes);

app.get('/', (req, res) => {
  res.send('API de El Freno Charro funcionando.');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
