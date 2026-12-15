# AWA Migration Plugin website

The official site for AWA Migration Plugin. This standalone Next.js app does not use WordPress, PHP, MySQL, Firebase, or Supabase as its website backend.

## Requirements

- Node.js 20.9 or later
- npm
- MongoDB (local or MongoDB Atlas)

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Set `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and `ADMIN_SESSION_SECRET`.
3. Install packages and start Next.js:

   ```sh
   npm install
   npm run dev
   ```

4. Open http://localhost:3000. Use `/admin/login` to access the protected dashboard.

Refreshing any non-home page returns to the homepage; normal in-app navigation is unchanged.

Generate a bcrypt password hash with:

```sh
node -e "require('bcryptjs').hash('replace-with-a-strong-password', 12).then(console.log)"
```

Set `ADMIN_SESSION_SECRET` to a unique random value of at least 32 characters. For example, generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Never commit `.env.local`.

The contact form, newsletter, documentation portal, and admin dashboard require a MongoDB connection. Documentation seed articles are inserted on the first documentation API request. You can also run `npm run seed:docs` after configuring the database.

## MongoDB Atlas

1. Create a MongoDB Atlas project and cluster.
2. Create a database user with a strong password; grant access only to the website database.
3. In **Network Access**, allow the addresses that need to connect. For Vercel, use an appropriate deployment egress allowlist if available; avoid opening access broadly unless required by your hosting setup.
4. Select **Connect → Drivers**, copy the Node.js connection string, replace the password placeholder, and set it as `MONGODB_URI`. URL-encode special characters in the username or password.
5. Keep `MONGODB_URI` server-only. Do not prefix it with `NEXT_PUBLIC_`.

The app creates the `Contact`, `Newsletter`, `Download`, `Documentation`, and `Admin` collections through Mongoose as data is written.

## Plugin ZIP

The download endpoint is intentionally disabled unless `PLUGIN_DOWNLOAD_URL` points to the actual published AWA Migration Plugin ZIP over HTTPS. Set `PLUGIN_VERSION` to match that release. A tracked download is recorded in MongoDB before redirecting. The website does not create or pretend to host a plugin archive.

## Deploy to Vercel

1. Push this website project to a Git provider and import it into Vercel.
2. Add the environment variables from `.env.example` in the Vercel project settings. Configure MongoDB Atlas network access for the deployment.
3. Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin. Add the real release URL only when the plugin ZIP is published.
4. Deploy. Vercel detects the Next.js app automatically; use the standard build command `npm run build`.

No free plan is offered. Set `NEXT_PUBLIC_CORE_PRICE` and `NEXT_PUBLIC_PRO_PRICE` only after prices are approved. `NEXT_PUBLIC_PRICE_INTERVAL` controls the displayed interval label.

## Checks

```sh
npm run typecheck
npm run build
```

The public form rate limiter is process-local and best-effort on serverless deployments. For globally consistent production rate limits, use a shared store when the traffic model requires it.
