# AuthFlow

A full-stack authentication system with React, Express, MongoDB, JWT, bcrypt-compatible password hashing, protected routes, token expiration, logout invalidation, and an admin user-management panel.

## Local development

1. Install dependencies:

   ```bash
   npm run install:all
   ```

2. Copy the environment examples:

   ```bash
   cp Backend/.env.example Backend/.env
   cp Frontend/.env.example Frontend/.env
   ```

3. Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and optional admin credentials in `Backend/.env`.
4. Run both applications:

   ```bash
   npm run dev
   ```

The frontend runs at `http://localhost:5173`; the API runs at `http://localhost:5000`.

## Deploy to Vercel and Render

### Backend on Render

1. Create a new Blueprint from this repository and select `render.yaml`, or create a Node web service with `Backend` as the root directory.
2. Set `MONGODB_URI` to your MongoDB Atlas connection string.
3. Set `JWT_SECRET` to a long random value.
4. Set `CLIENT_URL` to your Vercel frontend URL. Multiple origins can be comma-separated.
5. Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optionally `ADMIN_NAME`. The admin is created or promoted when the API starts.

### Frontend on Vercel

1. Import the repository into Vercel. The root `vercel.json` builds the `Frontend` directory.
2. Set `VITE_API_URL` to `https://your-render-service.onrender.com/api`.
3. Redeploy after changing environment variables.

### MongoDB Atlas

Create a database user and allow network access for Render. Use the Atlas connection string in `MONGODB_URI`. For production, restrict network access where possible.

## Security notes

- Passwords are hashed with bcrypt (`bcryptjs`) at cost 12.
- JWTs expire using `JWT_EXPIRES_IN`.
- Logout increments a server-side token version, invalidating previously issued tokens.
- Signup cannot assign an admin role.
- Admin routes require both authentication and the `admin` role.
- Login/signup requests are rate-limited.
