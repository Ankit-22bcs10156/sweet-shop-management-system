# 🍭 Sweet Shop Management System

A full-stack, production-ready Sweet Shop Management System built with Next.js (App Router), TypeScript, PostgreSQL, and Prisma ORM.

## Features

### Authentication & Authorization
- ✅ JWT-based authentication with secure password hashing (bcrypt)
- ✅ Register and Login APIs
- ✅ Protected routes with middleware-based auth guards
- ✅ Role-based access control (USER and ADMIN)

### Sweet Management
- ✅ Create, list, search, update, and delete sweets
- ✅ Search by name, category, and price range
- ✅ Purchase functionality (decreases stock)
- ✅ Restock functionality (admin only)
- ✅ Real-time stock status

### Frontend
- ✅ Modern, fully responsive SPA
- ✅ Beautiful animations with Framer Motion
- ✅ Login and Register pages with validation
- ✅ Dashboard with sweets grid layout
- ✅ Search, filter, and debounce functionality
- ✅ Toast notifications for all actions
- ✅ Admin panel for managing sweets
- ✅ Mobile-first responsive design

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **Validation**: Zod
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Notifications**: React Hot Toast

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database running
- npm or yarn package manager

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/sweetshop"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
```

**Important**: Replace the values with your actual database credentials and a strong JWT secret.

### 3. Database Setup

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev --name init
```

### 4. Create an Admin User (Optional)

You can create an admin user directly in the database or through the registration API and then update the role in the database:

```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'your-email@example.com';
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
sweetshop/
├── app/
│   ├── api/
│   │   ├── auth/          # Authentication endpoints
│   │   └── sweets/        # Sweet management endpoints
│   ├── admin/             # Admin panel page
│   ├── login/             # Login page
│   ├── register/          # Register page
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Dashboard/homepage
├── components/            # Reusable React components
├── contexts/              # React contexts (Auth)
├── lib/                   # Utility functions
│   ├── auth.ts           # JWT & password utilities
│   ├── middleware.ts     # Auth middleware
│   ├── prisma.ts         # Prisma client
│   └── validations.ts    # Zod schemas
├── prisma/
│   └── schema.prisma     # Database schema
└── types/                # TypeScript type definitions
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user

### Sweets

- `GET /api/sweets` - List all sweets (with search/filter params)
- `POST /api/sweets` - Create a new sweet (admin only)
- `GET /api/sweets/[id]` - Get a specific sweet
- `PATCH /api/sweets/[id]` - Update a sweet (admin only)
- `DELETE /api/sweets/[id]` - Delete a sweet (admin only)
- `POST /api/sweets/[id]/purchase` - Purchase a sweet (decreases stock)
- `POST /api/sweets/[id]/restock` - Restock a sweet (admin only)

## User Roles

- **USER**: Can view and purchase sweets
- **ADMIN**: Can view, purchase, create, update, delete, and restock sweets

## Development

### Database Migrations

```bash
# Create a new migration
npx prisma migrate dev --name migration-name

# Apply migrations
npx prisma migrate deploy
```

### Prisma Studio

View and edit your database with Prisma Studio:

```bash
npx prisma studio
```

## Production Deployment

1. Set up your production PostgreSQL database
2. Update `DATABASE_URL` in your production environment
3. Set a strong `JWT_SECRET` in production
4. Run migrations: `npx prisma migrate deploy`
5. Build the application: `npm run build`
6. Start the production server: `npm start`

## License

MIT
