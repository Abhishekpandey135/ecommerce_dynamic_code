# BohoBlockPrinted API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/verify-otp` | Verify email OTP |
| POST | `/auth/login` | Login |
| POST | `/auth/google` | Google OAuth login |
| POST | `/auth/refresh-token` | Refresh access token |
| POST | `/auth/forgot-password` | Request password reset |
| PUT | `/auth/reset-password/:token` | Reset password |
| GET | `/auth/me` | Get current user (protected) |

## Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | List products (filters, sort, pagination) |
| GET | `/products/featured` | Featured, bestsellers, new, trending |
| GET | `/products/:slug` | Product detail |
| POST | `/products` | Create product (admin) |
| PUT | `/products/:id` | Update product (admin) |
| DELETE | `/products/:id` | Delete product (admin) |
| POST | `/products/bulk-upload` | Excel/CSV bulk import (admin) |

### Query Parameters (GET /products)

- `category`, `collection`, `subcategory`, `color`, `size`
- `minPrice`, `maxPrice`, `search`
- `sort`: newest, popular, price-asc, price-desc
- `page`, `limit`
- `featured`, `bestseller`, `new`, `trending`

## Cart & Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cart` | Get cart |
| POST | `/cart/add` | Add to cart |
| PUT | `/cart/item/:itemId` | Update quantity |
| DELETE | `/cart/item/:itemId` | Remove item |
| POST | `/orders` | Create order |
| POST | `/orders/verify-razorpay` | Verify Razorpay payment |
| GET | `/orders/my-orders` | User orders |
| GET | `/orders/track` | Track order by number + email |

## Categories & Collections

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/categories` | List categories |
| GET | `/collections` | List collections |
| GET | `/collections/:slug` | Collection detail |

## Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/dashboard` | Dashboard stats |
| GET | `/customers` | Customer list |
| GET | `/coupons` | Coupon list |
| GET | `/settings` | Public settings |
| GET | `/faqs` | FAQ list |

## Database Models

- User, Product, Category, Collection, Order, Payment
- Review, Coupon, Cart, Blog, FAQ, Settings
- Notification, SupportTicket, GiftCard

## Roles

- `customer` - Store access
- `staff` - Basic admin access
- `manager` - Extended admin access
- `admin` - Full access
