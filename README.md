# NyayaSetu — Digital Justice & Rehabilitation Platform

NyayaSetu is a civic-tech/legal-tech prototype for improving legal-aid access,
case visibility, bail assistance, rights awareness and rehabilitation support
for undertrial prisoners in India.

## Current foundation

- React + Vite + Tailwind CSS
- React Router
- Motion (`motion/react`)
- React Icons
- Axios
- React Hook Form
- React Hot Toast
- Recharts (dependency reserved for the analytics module)
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt

## Run

### Client
```bash
cd client
npm install
npm run dev
```

### Server
Create `server/.env` from `server/.env.example`, then:

```bash
cd server
npm install
npm run dev
```

The frontend expects the API at `http://localhost:5000/api`.

## Design direction

The interface intentionally avoids the typical AI-generated dashboard aesthetic.
It uses a restrained civic/legal visual language: warm neutral colours,
clear typography, practical tables, subtle borders and purposeful motion.

Use synthetic/demo data only.
