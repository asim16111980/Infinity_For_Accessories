# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

### Frontend (React)
- `npm run dev` - Start development server (Vite) with HMR on http://localhost:5173
- `npm run build` - TypeScript check (`tsc -b`) then build for production
- `npm run lint` - Run ESLint on the codebase
- `npm run preview` - Preview production build locally

### Backend (Node.js + Express)
From the `server/` directory:
- `npm run dev` - Start backend server (nodemon) on http://localhost:5000
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production build
- `npm run lint` - Run ESLint

**Note**: Backend requires a MongoDB instance running. Set `MONGODB_URI` in `server/.env` (create from `.env.example`).

## Architecture Overview

### Tech Stack
- **React 19** with TypeScript (strict mode enabled)
- **Vite** for fast development and building
- **Tailwind CSS 4** for styling (RTL-first Arabic e-commerce design)
- **React Router DOM 7** for client-side routing
- **Axios** for API communication

### Project Structure

```
src/
├── components/     # Reusable UI components (Navbar, Footer, ProductCard, ProtectedRoute)
├── pages/          # Page components mapped to routes
├── context/        # React Context providers (AuthContext, CartContext)
├── assets/         # Static assets (images, icons)
├── App.tsx         # Main app component with route definitions
├── main.tsx        # Entry point, wraps app with providers (Router, Auth, Cart)
└── index.css       # Global styles, Tailwind directives, custom component classes
```

### Routing

All routes are defined in `App.tsx` using `react-router-dom`:

- Public routes: `/`, `/products`, `/products/:id`, `/cart`, `/login`, `/register`
- Protected routes: `/checkout`, `/profile`, `/admin/*` (wrapped with `ProtectedRoute`, admin routes require `adminOnly`)

### State Management

- **AuthContext**: Manages user authentication state, login/register/logout functions. Persists user to localStorage. Sets axios Authorization header when authenticated.
- **CartContext**: Manages shopping cart items, persists to localStorage. Provides cart operations (addItem, removeItem, updateQuantity, clearCart) and computed values (totalItems, subtotal).

### API Integration

- Centralized service layer in `src/services/api.ts` using axios instance with interceptor for auth headers
- Authentication uses Bearer tokens stored in localStorage
- All HTTP requests go through the service layer (`authApi`, `productApi`, `orderApi`)
- Vite proxy: `/api` → `http://localhost:5000` (development only)

### Styling Conventions

- **Tailwind CSS 4** with custom color palette: rose (primary), gold (accent)
- **RTL layout**: `direction: rtl` globally, Arabic font family (Cairo/Tajawal)
- Common component classes defined in `index.css`: `.btn-primary`, `.btn-secondary`, `.card`, `.input-field`
- Components follow a consistent design language: rounded-xl/2xl, rose accent colors, subtle shadows

### TypeScript Configuration

- Two tsconfig files: `tsconfig.app.json` (app code) and `tsconfig.node.json` (build tools)
- Strict mode enabled: `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- Module resolution: bundler mode for Vite compatibility

### ESLint Configuration

- Uses `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- Lints `.ts`/`.tsx` files; ignores `dist` folder
- React refresh plugin enabled for fast refresh during development

### Working with the Backend

The frontend expects a backend API running on port 5000. All `/api/*` requests are proxied by Vite in development. Ensure the backend is running before testing authentication or order features.

#### Backend API (Node.js + Express + MongoDB)

- **Location**: `server/` directory
- **Start**: `cd server && npm run dev` (requires MongoDB running)
- **Config**: Copy `server/.env.example` to `server/.env` and fill values

**API Routes**:
- `POST   /api/auth/register` - Register user
- `POST   /api/auth/login`    - Login user
- `GET    /api/auth/me`       - Get current user (auth required)
- `GET    /api/products`      - List products (supports `?category=`, `?featured=`, `?page=`, `?limit=`, `?sort=`)
- `GET    /api/products/:id`  - Get single product
- `POST   /api/products`      - Create product (ADMIN)
- `PUT    /api/products/:id`  - Update product (ADMIN)
- `DELETE /api/products/:id`  - Delete product (ADMIN)
- `GET    /api/products/featured` - Get featured products (newest 8)
- `POST   /api/orders`        - Create order (auth required)
- `GET    /api/orders/my`     - Get logged-in user's orders
- `GET    /api/orders`        - Get all orders (ADMIN)
- `GET    /api/orders/:id`    - Get single order (owner or admin)
- `PUT    /api/orders/:id/status` - Update order status (ADMIN)

#### Admin Dashboard

Integrated into the same React app under `/admin` routes. Admin users (role: 'admin') can:

- **Dashboard** (`/admin`) - Stats overview
- **Products** (`/admin/products`) - Manage products (CRUD)
- **Orders** (`/admin/orders`) - View all orders and update status
- **Users** (`/admin/users`) - User list (placeholder)

To grant admin access, manually update a user's role to 'admin' in the MongoDB database (via shell or Compass).

### Internationalization

The UI is exclusively Arabic (RTL). All text content is in Arabic. When adding new UI text, use Arabic and maintain RTL layout consistency.

### Component Patterns

- Use function components with hooks
- Follow existing patterns: contextual state via `useAuth()` and `useCart()`
- ProtectedRoute component guards authenticated routes
- Components reference product fields: `_id`, `nameAr`, `images`, `price`, `discount`, `stock`, `rating`, `numReviews`

### Notable Conventions

- File extensions: `.jsx` for React components, `.tsx` for TypeScript React files
- No test files present yet; if adding tests, follow Vite/React testing library conventions
- Axios defaults used for auth header injection (see `AuthContext.jsx:31-37`)

## Backend Architecture (Node.js + Express + MongoDB)

### Backend Structure (MVC Pattern)

The backend follows a modular MVC-like architecture:

```
server/src/
├── config/         # Configuration (database, environment)
├── controllers/    # Request handlers (business logic)
├── middleware/     # Express middleware (auth, admin, error handling)
├── models/         # MongoDB schemas (User, Product, Order)
├── routes/         # API route definitions
├── services/       # Business logic services
├── utils/          # Helper utilities (JWT token generation)
└── server.ts       # App entry point, middleware setup
```

### Database Models

**User** (`models/User.ts`)
- Fields: `name`, `email`, `password` (hashed with bcrypt), `phone?`, `role` ('user' | 'admin')
- Timestamps enabled

**Product** (`models/Product.ts`)
- Fields: `nameAr` (required), `nameEn?`, `descriptionAr` (required), `descriptionEn?`
- `price` (required, min 0), `discount?` (0-100%), `stock` (required, min 0)
- `images` (array of strings, at least one required)
- `category` (enum: necklaces, bracelets, rings, earrings, bags, scarves)
- `rating` (0-5), `numReviews`
- Timestamps enabled

**Order** (`models/Order.ts`)
- Fields: `user` (ref: User), `items` (product references with snapshot data)
- `shippingAddress` (name, phone, street, city), `paymentMethod`
- `totalAmount`, `status` (enum: pending, processing, shipped, delivered, cancelled)
- Timestamps enabled

### Authentication & Authorization

- **JWT-based auth**: Users receive a token on login/register
- Token stored in localStorage (frontend) and sent as `Bearer` in Authorization header
- Backend middleware:
  - `auth`: Verifies JWT, attaches user to `req.user`
  - `admin`: Checks `req.user.role === 'admin'`
- Token verification also happens on frontend mount via `AuthContext`

### API Middleware Stack

1. CORS: Allows requests from `FRONTEND_URL` with credentials
2. JSON body parser: `express.json()`
3. Routes mounted: `/api/auth`, `/api/products`, `/api/orders`
4. 404 handler for unknown routes
5. Global error handler (`middleware/errorHandler.ts`) with `AppError` custom error class

### Validation

- Input validation uses **Zod** on the backend (`middleware/validation.ts`)
- Mongoose schema validation for database constraints
- Frontend forms should also validate before API calls

### API Response Format

Standardized error responses via error handler:
```json
{
  "success": false,
  "message": "Error message",
  "errors"? : [...]
}
```

### Environment Configuration

Backend `.env` (copy from `.env.example`):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/infinity
JWT_SECRET=CHANGE_THIS_TO_A_SECURE_RANDOM_STRING_MINIMUM_32_CHARACTERS_IN_PRODUCTION
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Important**: Generate a strong random secret (at least 32 characters) for production. Use a password generator or command like:
- `openssl rand -base64 32`
- `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

### Backend Utilities

- `utils/generateToken.ts`: Creates JWT tokens with userId and role payload
- `config/database.ts`: Mongoose connection helper
- `config/env.ts`: Typed environment variable accessor

## Styling & Theming

- **Tailwind CSS 4** with custom color palette:
  - Primary: `rose` (shades 50-700, with 500 as main accent)
  - Accent: `gold` (shades 100-600)
- **RTL-first design**: Global `direction: rtl`, Arabic fonts (Cairo, Tajawal)
- Common component classes in `index.css`: `.btn-primary`, `.btn-secondary`, `.card`, `.input-field`
- Consistent spacing/rounded corners: `rounded-xl` or `rounded-2xl`, subtle shadows

## TypeScript Configuration

- Dual tsconfig: `tsconfig.app.json` (React app) and `tsconfig.node.json` (build tools)
- Strict mode: `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- Bundler mode for Vite compatibility with path mapping

## ESLint Rules

- Uses modern flat config: `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- Targets `.ts`/`.tsx` files; ignores `dist`
- React fast refresh enabled for HMR during development

## Internationalization (i18n)

- UI is exclusively Arabic (RTL)
- All text content uses Arabic script
- Product names/descriptions have Arabic (`nameAr`, `descriptionAr`) and optional English (`nameEn`, `descriptionEn`) fields
- Maintain RTL layout consistency when adding new components

## Component Patterns

- Function components with hooks exclusively
- State management via Context: `useAuth()`, `useCart()`
- Protected routes use `ProtectedRoute` component (handles auth redirect)
- Admin routes require both auth and `adminOnly` prop
- Product data model fields: `_id`, `nameAr`, `images[]`, `price`, `discount`, `stock`, `rating`, `numReviews`
- Components should be presentational where possible; container logic in pages

## Testing Conventions

No test framework is currently configured. If adding tests:
- Frontend: Use Vitest + React Testing Library (Vite-native, works with existing setup)
- Backend: Use Jest or Mocha/Chai with Supertest for API endpoints
- Place tests alongside files or in `__tests__` directories
- Aim for unit tests on utility functions and integration tests on API routes

## Development Workflow

1. Ensure MongoDB is running (local or cloud instance)
2. Start backend: `cd server && npm run dev`
3. Start frontend: `npm run dev` (in project root)
4. Access app at `http://localhost:5173`
5. API requests proxy to `http://localhost:5000` via Vite

### Seeding Admin User

Admin access is controlled by the `role` field in the User model. To create an admin:
- Update a user's role directly in MongoDB: `db.users.updateOne({email: "admin@example.com"}, {$set: {role: "admin"}})`
- Or use MongoDB Compass to edit the user document

## Vite Proxy Configuration

Development server proxies `/api/*` to `http://localhost:5000` (see `vite.config.ts`):
- Allows frontend to make relative API calls without CORS issues
- Production should configure reverse proxy (nginx/Apache) or set `VITE_API_URL` to full backend URL

## Security Considerations

- **Never commit** `.env` files or secrets; `.env` is gitignored
- Use strong `JWT_SECRET` (min 32 chars, random)
- Bcrypt handles password hashing (backend)
- Admin routes protected by middleware; only assign admin role to trusted accounts
- CORS restricted to `FRONTEND_URL` in production
- Input validation on both frontend and backend
- Order total calculations should be validated server-side to prevent price tampering

## Future Improvements (Known Gaps)

- **Testing**: Add unit and integration tests
- **API Documentation**: Consider OpenAPI/Swagger
- **Image Upload**: Currently using image URLs; could integrate Cloudinary/S3
- **Reviews**: Product reviews are tracked but no UI for submitting reviews
- **Email Notifications**: Order confirmations, status updates
- **Payment Integration**: Online payment method placeholder exists but not implemented
- **Search & Filters**: Basic product filtering; could enhance with search, price ranges, etc.

## Known Code Issues

**App.tsx contains duplicate component definitions**: Lines 63-101 duplicate the main `App` component. The file has both an `AppContent` component (lines 22-61) and a duplicate `App` component (lines 63-101). The last definition likely overrides the first. Clean up by removing the duplicate and keeping only the intended structure (prefer the `AppContent` pattern with conditional Navbar/Footer based on admin routes).

## Quick Reference Card

- Frontend URL: http://localhost:5173
- Backend URL: http://localhost:5000
- MongoDB: Ensure running locally (default: `mongodb://localhost:27017/infinity`)
- API base: `/api` (proxied to backend via Vite)
- Auth: JWT Bearer token stored in localStorage
- Admin: Set user role to 'admin' in database
- Categories: necklaces, bracelets, rings, earrings, bags, scarves
- Order statuses: pending, processing, shipped, delivered, cancelled
- Currency: All prices in the codebase are in numeric format (assumed to be local currency)

## Get Help

- Vite docs: https://vitejs.dev/guide/
- React 19: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/docs
- Mongoose: https://mongoosejs.com/docs/
- Express: https://expressjs.com/

