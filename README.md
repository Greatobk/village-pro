# Village Pro - Farmer-Buyer Marketplace

A web application connecting farmers with buyers, built with React (TypeScript) frontend and Node.js/Express/PostgreSQL backend.

## Features

- **User Authentication**: Separate login/signup for farmers and buyers
- **Role-based Access**: Different views and permissions for farmers vs buyers
- **Product Management**: Farmers can add and manage their produce
- **Marketplace**: Buyers can browse available products and contact farmers
- **PostgreSQL Database**: Persistent data storage

## Tech Stack

### Frontend
- React with TypeScript
- React Router for navigation
- Vite for build tooling
- Vanilla CSS for styling

### Backend
- Node.js with Express
- TypeScript
- PostgreSQL database
- CORS enabled for cross-origin requests

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Setup Instructions

### 1. Clone the repository
```bash
cd /home/sonobk/Documents/Web\ Development/village-pro
```

### 2. Database Setup

Make sure PostgreSQL is running, then create the database and user:

```bash
sudo -u postgres psql -c "CREATE USER sonobk WITH SUPERUSER PASSWORD 'postgres';"
sudo -u postgres psql -c "CREATE DATABASE village_pro OWNER sonobk;"
```

### 3. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory (already created):
```
PORT=5000
DATABASE_URL=postgres://sonobk:postgres@localhost:5432/village_pro
JWT_SECRET=your_super_secret_key_change_this
```

Start the backend server:
```bash
npm run dev
```

The server will run on `http://localhost:5000` and automatically:
- Initialize database tables (users, products)
- Seed initial product data

### 4. Frontend Setup

In a new terminal:
```bash
cd /home/sonobk/Documents/Web\ Development/village-pro
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

### For Farmers
1. Sign up with role "Farmer"
2. Login with your credentials
3. Navigate to "Add Produce" to list your products
4. View your products in "My Produce"

### For Buyers
1. Sign up with role "Buyer"
2. Login with your credentials
3. Browse available products in "Marketplace"
4. Contact farmers for products you're interested in

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Add a new product (farmers only)

## Database Schema

### Users Table
- `id` (SERIAL PRIMARY KEY)
- `email` (VARCHAR UNIQUE)
- `name` (VARCHAR)
- `password` (VARCHAR)
- `role` (VARCHAR - 'farmer' or 'buyer')

### Products Table
- `id` (SERIAL PRIMARY KEY)
- `name` (VARCHAR)
- `price` (INTEGER)
- `quantity` (VARCHAR)
- `farmer_email` (VARCHAR)

## Development

### Backend Development
```bash
cd server
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
npm run dev  # Vite dev server with hot reload
```

## Security Notes

⚠️ **Important**: This is a development version. For production:
- Implement password hashing (bcrypt)
- Add JWT token authentication
- Use environment variables for all secrets
- Add input validation and sanitization
- Implement rate limiting
- Add HTTPS
- Secure CORS configuration

## Project Structure

```
village-pro/
├── server/                 # Backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── db.ts          # Database connection
│   │   ├── seed.ts        # Database seeding
│   │   └── index.ts       # Server entry point
│   ├── .env               # Environment variables
│   ├── package.json
│   └── tsconfig.json
├── src/                   # Frontend
│   ├── component/         # React components
│   ├── context/           # React context (Auth)
│   ├── pages/             # Page components
│   ├── App.tsx            # Main app component
│   └── index.css          # Global styles
├── package.json
└── README.md
```

## License

MIT
