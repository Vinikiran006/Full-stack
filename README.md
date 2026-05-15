# EVNT.SYS - Spatial Event Registration System

A premium, full-stack event registration platform built with the MERN stack. Features a non-traditional "Spatial Editorial" UI design.

## 🚀 Features
- **Spatial UI**: Asymmetric grids, glassmorphism, and bold editorial typography.
- **Waitlist Logic**: Automatic promotion of waitlisted participants when a spot opens up.
- **Admin Console**: Bento-box style dashboard with real-time stats.
- **Immersive Visuals**: Parallax effects, kinetic animations, and grain textures.
- **Responsive**: Fluid layouts for all screen sizes.

## 🛠️ Tech Stack
- **Frontend**: React, Tailwind CSS, Framer Motion, Axios, Lucide React.
- **Backend**: Node.js, Express, MongoDB, Mongoose, Joi.
- **Design**: "Spatial Editorial" - Dark mode only.

## 📦 Setup Instructions

### 1. Backend Setup
1. Navigate to `/server`.
2. Install dependencies: `npm install`.
3. Create a `.env` file based on `.env.example`.
4. Run the seed script: `node seed.js`.
5. Start the server: `npm run dev` (using nodemon).

### 2. Frontend Setup
1. Navigate to `/client`.
2. Install dependencies: `npm install`.
3. Create a `.env` file: `VITE_API_URL=http://localhost:5000/api`.
4. Start the dev server: `npm run dev`.

## 📂 Project Structure
```
/server
  /models        → Mongoose schemas
  /routes        → API routes
  /controllers   → Logic
  /middleware    → Validation, Error handling
  seed.js        → Sample data
  server.js      → Entry point

/client
  /src
    /components  → UI pieces
    /pages       → Views
    /services    → API calls
    /styles      → CSS / Theme
```

## 📜 License
MIT
