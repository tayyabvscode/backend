# Notifier Backend

This is a minimal Node/Express backend for the Notifier Flutter app. It provides:

- `/products` - GET: returns product catalog
- `/create-payment-intent` - POST: create Stripe PaymentIntent, returns `clientSecret`
- `/orders` - POST: create an order record (file-based store for demo)

Environment variables (see `.env.example`):

- `STRIPE_SECRET_KEY` - your Stripe secret key (test key for development)
- `PORT` - port to run the server

Development

1. Copy `.env.example` to `.env` and fill in `STRIPE_SECRET_KEY`.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Start server in development:

```bash
npm run dev
```

Notes for production

- Replace file-based storage with a proper database (Postgres, MongoDB, etc.)
- Ensure `STRIPE_SECRET_KEY` is stored securely in platform environment variables
- Use HTTPS and set `NODE_ENV=production`
- Add authentication & validation as necessary

Deployment

The project is ready for platforms like Render/Railway/Heroku. Ensure environment variables are set in the deployment platform and use `npm start`.
