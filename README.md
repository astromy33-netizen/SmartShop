# SmartStore

Multilingual IT books and digital learning store built with React + Vite.

## Setup

```bash
npm install
npm run dev
```

## MockAPI setup

1. Create a project in MockAPI.
2. Add resources: `products`, `users`, `reviews`, `orders`, `bookings`, `favorites`.
3. Use fields from the assignment specification.
4. Copy the base URL.

## Environment

Create `.env` in project root:

```bash
VITE_PRODUCTS_API_URL=https://6968854769178471522ab887.mockapi.io/productss
VITE_USERS_API_URL=https://6968854769178471522ab887.mockapi.io/users
VITE_ORDERS_API_URL=https://6969e5563a2b2151f8467c2f.mockapi.io/orders
VITE_REVIEWS_API_URL=https://6969e4093a2b2151f8467813.mockapi.io/reviews
VITE_FAVORITES_API_URL=https://6969e4093a2b2151f8467813.mockapi.io/favorites
VITE_BOOKINGS_API_URL=https://6969e5563a2b2151f8467c2f.mockapi.io/bookings
VITE_API_URL=https://6969e5563a2b2151f8467c2f.mockapi.io
```

## Admin user

Register a user through `/auth/register`, then update the role in MockAPI:

```json
{
  "role": "admin"
}
```

Or create an admin record directly in MockAPI `users` with role `admin`.

## Deploy to Vercel

1. Push the project to GitHub.
2. Import repository in Vercel.
3. Add environment variable `VITE_API_BASE_URL`.
4. Build command: `npm run build`, Output: `dist`.

## Notes

- All API calls are made through `src/services/api.js` with axios.
- Cart state is stored in `localStorage`.
- Theme and language are stored in `localStorage`.
