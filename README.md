# BohoBlockPrinted

Premium luxury handcrafted e-commerce platform built with the MERN stack.

**Brand:** BohoBlockPrinted  
**Tagline:** Handcrafted With Soul

## Project Structure

```
BohobloackedPrinted/
├── frontend/          # Customer-facing React + Vite store
├── backend/           # Express.js REST API
├── admin/             # Admin portal (React + Vite)
├── shared/            # Shared constants and types
└── docs/              # Documentation
```

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, Vite, Redux Toolkit, Tailwind CSS, Framer Motion, Swiper |
| Backend | Node.js, Express, MongoDB, Mongoose |
| Auth | JWT, Refresh Tokens, Google OAuth, OTP Email |
| Payments | Razorpay, Stripe, COD |
| Storage | Cloudinary |
| Email | Nodemailer |

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and secrets
npm install
npm run seed    # Seed database with sample data
npm run dev     # http://localhost:5000
```

**Default Admin:** `admin@bohoblockprinted.com` / `Admin@123`

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev     # http://localhost:5173
```

### 3. Admin Portal

```bash
cd admin
cp .env.example .env
npm install
npm run dev     # http://localhost:5174
```

## Features

### Store (Frontend)
- Luxury hero, featured collections, product sliders
- Advanced shop with filters, sorting, pagination
- Product detail with image zoom, variants, reviews
- Cart, wishlist, checkout (Razorpay/Stripe/COD)
- User auth with OTP verification
- SEO (meta tags, Open Graph, Schema, sitemap)
- Dark mode, responsive mobile-first design

### Admin Portal
- Dashboard with revenue charts and analytics
- Product management (CRUD, bulk upload)
- Order management with status workflow
- Customer, coupon, review management
- Role-based access (Admin, Manager, Staff)

### API
- RESTful endpoints for all resources
- JWT authentication with refresh tokens
- Cloudinary image uploads
- Email notifications (OTP, orders, abandoned cart)
- Dynamic sitemap and robots.txt

## Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | AWS EC2 |
| Database | MongoDB Atlas |
| Images | Cloudinary |

### Vercel (Frontend)

```bash
cd frontend
npm run build
# Deploy via Vercel CLI or connect GitHub repo
# Set VITE_API_URL to your production API URL
```

### AWS EC2 (Backend)

```bash
cd backend
npm install --production
# Use PM2: pm2 start src/server.js --name bbp-api
# Configure nginx reverse proxy and SSL
```

## Color Palette

| Color | Hex |
|-------|-----|
| Primary | #A86A3D |
| Secondary | #D8C3A5 |
| Background | #F8F2EB |
| Accent | #C97B63 |
| Dark Text | #3D2C22 |
| Gold | #B8860B |

## License

Proprietary - BohoBlockPrinted © 2026
