# El Freno Charro — Tienda en línea

Proyecto completo: catálogo + carrito (frontend) conectado a un backend
que crea pagos reales con Mercado Pago y cotiza el envío.

```
el-freno-charro/
├── frontend/
│   ├── index.html      ← catálogo, carrito, cotización de envío
│   └── gracias.html     ← página de "pago recibido"
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── routes/
│       ├── checkout.js  ← crea la preferencia de pago en Mercado Pago
│       └── shipping.js  ← cotización de envío (estimada, lista para conectar a Skydropx/Envia.com)
└── README.md
```

## 1. Cuenta de Mercado Pago

1. Crea o entra a tu cuenta en https://www.mercadopago.com.mx
2. Ve a **Tu negocio → Configuración → Credenciales** (o busca "Mercado Pago Developers").
3. Copia tu **Access Token de producción** (empieza con `APP_USR-...`). Mientras pruebas, puedes usar las credenciales de **prueba/sandbox** que también te da el panel.

## 2. Levantar el backend en tu computadora

```bash
cd backend
npm install
cp .env.example .env
```

Abre `.env` y pega tu `MP_ACCESS_TOKEN`. Deja `FRONTEND_URL=http://localhost:5500` si vas a abrir el frontend con una extensión tipo Live Server (o ajústalo al puerto que uses).

```bash
npm run dev
```

Deberías ver `Servidor corriendo en http://localhost:4000`.

## 3. Abrir el frontend

Abre `frontend/index.html` con Live Server (o cualquier servidor estático local — no funciona bien con doble clic directo porque el navegador bloquea algunas peticiones `fetch` desde `file://`).

Si tu backend corre en otro puerto o dominio, cambia esta línea al principio del `<script>` en `index.html`:

```js
const API_BASE_URL = 'http://localhost:4000';
```

Prueba el flujo completo: agrega productos, cotiza el envío con un código postal, da clic en "Proceder al pago" y deberías caer en el checkout real de Mercado Pago (en modo prueba si usaste credenciales de sandbox).

## 4. Conectar el envío real

`backend/routes/shipping.js` ahora mismo calcula una tarifa estimada (base + por kilo) solo para que el flujo funcione de principio a fin. Cuando tengas cuenta en **Skydropx**, **Envia.com** o **Mienvio.mx**, sustituye ese cálculo por la llamada real a su API — el endpoint y el formato de respuesta (`estimatedCost`, `carrier`, `etaDays`) ya están listos para que el frontend los reciba sin tocar nada más.

## 5. Desplegar a producción

**Backend** (Render o Railway, ambos tienen plan gratuito/muy barato):
1. Sube la carpeta `backend/` a un repositorio de GitHub.
2. En Render: New → Web Service → conecta el repo → Build command `npm install` → Start command `npm start`.
3. En las variables de entorno del servicio, agrega `MP_ACCESS_TOKEN` y `FRONTEND_URL` (la URL real donde vivirá tu tienda).
4. Cuando termine el deploy, copia la URL pública que te da Render (algo como `https://el-freno-charro-api.onrender.com`).

**Frontend** (Vercel, Netlify, o el hosting que ya tengas):
1. Sube la carpeta `frontend/` (puede ser arrastrándola directo en Netlify, o conectando el repo en Vercel).
2. Antes de subir, cambia `API_BASE_URL` en `index.html` por la URL real de tu backend del paso anterior.
3. Conecta tu dominio propio desde el panel del hosting.

## 6. Webhook de confirmación de pago (opcional, recomendado)

En tu panel de Mercado Pago → **Notificaciones webhooks**, registra esta URL una vez que tu backend esté desplegado:

```
https://TU-BACKEND.com/api/checkout/webhook
```

Ahí es donde, en producción, marcarías un pedido como pagado en tu base de datos. El endpoint ya existe en `backend/routes/checkout.js` y por ahora solo registra la notificación en consola — es el punto donde conectarías tu inventario o una hoja de cálculo/base de datos para llevar el control de pedidos.

## Notas

- Las fotos de producto se agregan directamente en el arreglo `PRODUCTS` dentro de `frontend/index.html` (hay un comentario ahí mismo explicando cómo).
- Este proyecto no guarda pedidos en ninguna base de datos todavía — solo procesa el pago. Si quieres llevar un historial de pedidos o control de inventario automático, es el siguiente paso natural.
