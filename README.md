# Disha Integrated Platform - DTC & CVR Enersol

A full-stack e-commerce web platform integrating two collaborating Hyderabad businesses:
1. **Disha Trading Company (DTC)**: Building hardware, locks, CPVC pipes, cables, power stabilizers, and digital safes.
2. **CVR Enersol**: Rooftop solar grids, EV charging points, energy-efficient heat pumps, and home automation systems.

## Features
- **Shared B2B/B2C storefront**: Clear tag indicators separating DTC physical goods from CVR custom installation services.
- **DTC Cart & Checkout**: Interactive quantity stepper, tax invoice calculations (18% GST), and secure Razorpay simulator checkout.
- **CVR Multi-Step Quote Wizard**: Site detail logger and pincode checks (restricts electrical installation to Hyderabad region).
- **Disha Care AI Chatbot**: Interactive customer support floating console linked to live SQLite databases to search products, verify locations, and explain B2B contractor pricing.
- **Operations Admin Portal**: Controls to update shipping stages (`PLACED → PACKED → SHIPPED → DELIVERED`) and payment status.
- **Inquiry tracking timeline**: Live track stepper linked to orders database.

## Technical Architecture
- **Frontend**: React (Vite) styled with customized TailwindCSS, State management with Zustand (persists session cart & chat), animation effects with Framer Motion, and Lucide Icons.
- **Backend**: Node.js + Express API server.
- **Database**: SQLite serverless file database configured with Prisma ORM client bindings.

## Setup Instructions

### 1. Installation
In the root directory, run:
```bash
npm run install:all
```
This installs backend dependencies, and client packages (`framer-motion`, `zustand`, `lucide-react`, `tailwindcss`, `postcss`, `autoprefixer`).

### 2. Database Synchronization & Seed
Generate Prisma Client bindings, push SQLite schemas, and seed database table entries:
```bash
npm run db:setup
```
This seeds 25+ products across 19 categories with specs, verified customer reviews, and mock logs.

### 3. Launch Development Server
Launch both the backend API server (on port `5000`) and the Vite React server (on port `5173`) concurrently:
```bash
npm run dev
```

Open your browser to `http://localhost:5173`.
To inspect raw logs or update order stages, navigate to the **Admin Panel** in the top header.
To chat, toggle the **Disha Care** chatbot bubble in the bottom right corner.
