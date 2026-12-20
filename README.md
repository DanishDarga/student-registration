# Student Registration

A full-stack course registration application for students and teachers. The React
client uses a shared Express API backed by MongoDB.

## Features

- Separate student and teacher registration and login
- JWT-based authenticated sessions
- Course creation and editing for teachers
- Course enrollment and de-enrollment for students
- MongoDB persistence with Mongoose

## Tech Stack

- React 19 and React Router
- Node.js and Express
- MongoDB and Mongoose
- JSON Web Tokens and bcrypt

## Prerequisites

- Node.js 20 or newer
- npm
- A MongoDB database (local or MongoDB Atlas)

## Local Setup

1. Install dependencies:

   ```bash
   cd server
   npm ci
   cd ../client
   npm ci
   cd ..
   ```

2. Create the server environment file:

   ```bash
   cp server/.env.example server/.env
   ```

   On Windows PowerShell, use:

   ```powershell
   Copy-Item server\.env.example server\.env
   ```

3. Set `MONGO_URI` to a MongoDB connection string and `JWT_SECRET` to a strong,
   random value. Keep `server/.env` private.

4. Start the API:

   ```bash
   cd server
   npm start
   ```

5. In a second terminal, start the React app:

   ```bash
   cd client
   npm start
   ```

The client runs at `http://localhost:3000` and proxies API requests to
`http://localhost:5000` only when deployed behind the same Express process or
when a development proxy is configured.

## Scripts

### Server

- `npm start` - start the API server

### Client

- `npm start` - start the development server
- `npm test -- --watchAll=false` - run tests once
- `npm run build` - create a production build

## Deployment

Build the client, then start the server:

```bash
cd client
npm ci
npm run build
cd ../server
npm ci
npm start
```

In production, set `MONGO_URI`, `JWT_SECRET`, `PORT`, and optionally
`CLIENT_ORIGIN` through the hosting provider's environment settings. Never
commit `.env` files or database credentials.

### Render

For a service whose root directory is the repository root, use:

- Build command: `npm ci --prefix server && npm ci --prefix client && npm run build --prefix client`
- Start command: `npm start --prefix server`

Do not append `&& node server.js` to the start command; the server entry point
is `server/server.js`, and the `start` script already runs it. Set `MONGO_URI`
and `JWT_SECRET` in the Render environment settings.

If startup reports `querySrv ENOTFOUND _mongodb._tcp.<host>`, MongoDB's SRV
hostname in `MONGO_URI` cannot be resolved. Copy the current connection string
from the MongoDB Atlas cluster's **Connect → Drivers** dialog and update
`MONGO_URI` in Render. Confirm the cluster exists and is running. Atlas network
access rules are a separate step to check after the hostname resolves.

## Security

If a database username, password, or JWT secret has been exposed, rotate it
before publishing or deploying the repository.

## License

No license is currently specified. Add a license before treating this repository
as open source.
