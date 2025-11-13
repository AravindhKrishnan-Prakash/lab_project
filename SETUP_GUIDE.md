# PSG Lab Track - Complete Setup Guide

## Overview

PSG Lab Track is a comprehensive Laboratory Equipment Management System with:
- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript + PostgreSQL
- **Authentication**: JWT-based with role-based access control
- **Features**: Equipment tracking, QR code generation, verification system, analytics dashboard

---

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **PostgreSQL** (v14 or higher)
   - Download from: https://www.postgresql.org/download/
   - Verify: `psql --version`

3. **npm** (comes with Node.js)
   - Verify: `npm --version`

---

## Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd psg-lab-track/backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables

The `.env` file is already created with default values. Update if needed:

```env
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=psg_lab_track
DB_USER=postgres
DB_PASSWORD=postgres  # Change this to your PostgreSQL password

# JWT Configuration
JWT_SECRET=psg-lab-track-super-secret-jwt-key-2024
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Step 4: Create PostgreSQL Database

**Option A: Using psql command line**
```bash
psql -U postgres
CREATE DATABASE psg_lab_track;
\q
```

**Option B: Using pgAdmin**
1. Open pgAdmin
2. Right-click on "Databases"
3. Select "Create" > "Database"
4. Name it `psg_lab_track`
5. Click "Save"

### Step 5: Run Database Migrations
```bash
npm run migrate
```

This creates all necessary tables:
- departments
- users
- labs
- equipment
- verifications

### Step 6: Seed Database with Sample Data
```bash
npm run seed
```

This populates the database with:
- 4 departments (CSE, ECE, MECH, EEE)
- 5 users with different roles
- 3 labs
- 3 equipment items
- 2 verification records

### Step 7: Start the Backend Server
```bash
npm run dev
```

You should see:
```
✅ Database connected successfully
✅ Database connection verified
🚀 Server running on port 5000
📍 Environment: development
🌐 CORS enabled for: http://localhost:5173
```

---

## Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd psg-lab-track
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Frontend Development Server
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## Testing the Application

### Step 1: Open Browser
Navigate to: http://localhost:5173

### Step 2: Login with Test Credentials

| Role | Email | Password | Permissions |
|------|-------|----------|-------------|
| **Principal** | principal@psg.edu | password123 | Full access to all features |
| **HOD** | hod.cse@psg.edu | password123 | Manage department resources |
| **Faculty** | faculty.cse@psg.edu | password123 | Manage equipment in labs |
| **Lab Assistant** | lab.cse@psg.edu | password123 | Verify equipment |

### Step 3: Explore Features

1. **Dashboard**: View statistics and analytics
2. **Equipment**: Browse, create, and manage equipment
3. **Labs**: View and manage laboratory information
4. **Verification**: Scan QR codes and verify equipment
5. **Users**: Manage system users (admin only)
6. **Reports**: Generate and view reports
7. **Calendar**: View verification schedules

---

## API Endpoints Reference

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Equipment
- `GET /api/equipment` - List all equipment
- `GET /api/equipment/:id` - Get equipment details
- `GET /api/equipment/qr/:qrCode` - Get by QR code
- `POST /api/equipment` - Create equipment
- `PUT /api/equipment/:id` - Update equipment
- `DELETE /api/equipment/:id` - Delete equipment

### Labs
- `GET /api/labs` - List all labs
- `GET /api/labs/:id` - Get lab details
- `POST /api/labs` - Create lab
- `PUT /api/labs/:id` - Update lab

### Verifications
- `GET /api/verifications` - List verifications
- `POST /api/verifications` - Create verification
- `GET /api/verifications/monthly-status` - Monthly stats

### Dashboard
- `GET /api/dashboard/overview` - Dashboard statistics
- `GET /api/dashboard/recent-activity` - Recent activity

### Users
- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user details
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Departments
- `GET /api/departments` - List all departments

---

## Troubleshooting

### Backend Issues

**Problem: Database connection failed**
```
Solution:
1. Ensure PostgreSQL is running
2. Check DB credentials in .env file
3. Verify database exists: psql -U postgres -l
```

**Problem: Port 5000 already in use**
```
Solution:
1. Change PORT in backend/.env to another port (e.g., 5001)
2. Update VITE_API_URL in frontend .env accordingly
```

**Problem: Migration errors**
```
Solution:
1. Drop database: psql -U postgres -c "DROP DATABASE psg_lab_track;"
2. Recreate: psql -U postgres -c "CREATE DATABASE psg_lab_track;"
3. Run migrations again: npm run migrate
```

### Frontend Issues

**Problem: API connection refused**
```
Solution:
1. Ensure backend is running on port 5000
2. Check VITE_API_URL in .env file
3. Verify CORS settings in backend
```

**Problem: Login not working**
```
Solution:
1. Check backend logs for errors
2. Verify database is seeded: npm run seed
3. Clear browser cache and localStorage
```

---

## Database Schema

### Users Table
- Stores user information with roles
- Password hashed with bcrypt
- Links to departments

### Departments Table
- Academic departments
- Used for organizing labs and users

### Labs Table
- Laboratory information
- Belongs to department
- Has faculty in-charge

### Equipment Table
- Equipment inventory
- QR code for tracking
- Status tracking (Working, Not Working, etc.)
- Links to lab and faculty

### Verifications Table
- Equipment verification records
- GPS coordinates support
- Status and remarks
- Links equipment and verifier

---

## Production Deployment

### Backend Deployment

1. **Build the application**
```bash
npm run build
```

2. **Set production environment variables**
```env
NODE_ENV=production
DB_HOST=your-production-db-host
DB_PASSWORD=strong-password
JWT_SECRET=strong-random-secret
CORS_ORIGIN=https://your-frontend-domain.com
```

3. **Start production server**
```bash
npm start
```

### Frontend Deployment

1. **Update API URL**
```env
VITE_API_URL=https://your-backend-api.com/api
```

2. **Build for production**
```bash
npm run build
```

3. **Deploy the `dist` folder** to your hosting service (Vercel, Netlify, etc.)

---

## Security Best Practices

1. **Change default passwords** in production
2. **Use strong JWT_SECRET** (generate with: `openssl rand -base64 32`)
3. **Enable HTTPS** in production
4. **Implement rate limiting** for API endpoints
5. **Regular database backups**
6. **Keep dependencies updated**: `npm audit fix`

---

## Support & Documentation

- **Backend README**: `backend/README.md`
- **API Documentation**: Available at `/api/docs` (if implemented)
- **Database Schema**: See migrations in `backend/src/db/migrate.ts`

---

## Quick Start Commands

### Backend
```bash
cd psg-lab-track/backend
npm install
npm run migrate
npm run seed
npm run dev
```

### Frontend
```bash
cd psg-lab-track
npm install
npm run dev
```

### Access Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

---

## License

MIT License - Feel free to use and modify for your needs.
