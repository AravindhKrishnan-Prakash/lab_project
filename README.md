# PSG Lab Track - Laboratory Equipment Management System

A comprehensive web application for managing laboratory equipment in educational institutions with QR code tracking, verification system, and role-based access control.

![PSG Lab Track](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Features

- **User Authentication** - Secure registration and login with JWT
- **Role-Based Access Control** - 4 user roles (Principal, HOD, Faculty, Lab Assistant)
- **Equipment Management** - Complete CRUD operations with QR code generation
- **QR Code System** - Generate and scan QR codes for equipment tracking
- **Verification System** - Equipment verification with GPS location tracking
- **Lab Management** - Manage multiple laboratories across departments
- **User Management** - Create and manage users with different roles
- **Dashboard & Analytics** - Real-time statistics and charts
- **Reports** - Generate and export equipment and verification reports
- **Calendar View** - View verification schedules

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Vite (Build tool)
- Tailwind CSS (Styling)
- shadcn/ui (UI Components)
- Zustand (State Management)
- React Query (Data Fetching)
- React Router v6 (Routing)
- Axios (HTTP Client)
- Recharts (Charts)
- html5-qrcode (QR Scanning)

### Backend
- Node.js with TypeScript
- Express.js (Web Framework)
- PostgreSQL (Database)
- JWT (Authentication)
- bcryptjs (Password Hashing)
- Zod (Validation)

## � Prereequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** (comes with Node.js)
- **Git** (for cloning) - [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/psg-lab-track.git
cd psg-lab-track
```

### 2. Database Setup

#### Install PostgreSQL
1. Download and install PostgreSQL from [official website](https://www.postgresql.org/download/)
2. During installation, remember the password you set for the `postgres` user
3. PostgreSQL will run on default port `5432`

#### Create Database

**Option A: Using pgAdmin (GUI)**
1. Open pgAdmin 4
2. Connect to PostgreSQL server (enter your password)
3. Right-click on "Databases"
4. Select "Create" → "Database"
5. Name: `psg_lab_track`
6. Click "Save"

**Option B: Using Command Line**
```bash
psql -U postgres
CREATE DATABASE psg_lab_track;
\q
```

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and update with your settings
cp .env.example .env

# Edit .env file with your PostgreSQL password
# DB_PASSWORD=your_postgres_password_here

# Run database migrations (creates tables)
npm run migrate

# Seed database with sample data (optional)
npm run seed

# Start backend server
npm run dev
```

**Backend will run on:** `http://localhost:5001`

### 4. Frontend Setup

Open a **new terminal** window:

```bash
# Navigate to project root
cd psg-lab-track

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

**Frontend will run on:** `http://localhost:8080` (or the port shown in terminal)

### 5. Access Application

Open your browser and navigate to:
```
http://localhost:8080
```

## 🔐 Default Credentials

After seeding the database, you can login with these demo accounts:

| Role | Email | Password |
|------|-------|----------|
| **Principal** | principal@psg.edu | password123 |
| **HOD** | hod.cse@psg.edu | password123 |
| **Faculty** | faculty.cse@psg.edu | password123 |
| **Lab Assistant** | lab.cse@psg.edu | password123 |

Or register a new account at: `/register`

## 📁 Project Structure

```
psg-lab-track/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/            # Database configuration
│   │   ├── controllers/       # Request handlers
│   │   ├── db/                # Migrations and seeds
│   │   ├── middleware/        # Auth and error handling
│   │   ├── routes/            # API routes
│   │   ├── types/             # TypeScript types
│   │   └── server.ts          # Main server file
│   ├── .env                   # Environment variables
│   └── package.json
│
├── src/                       # Frontend source
│   ├── components/           # React components
│   ├── pages/                # Page components
│   ├── stores/               # State management
│   ├── lib/                  # Utilities and API
│   └── types/                # TypeScript types
│
├── .env                      # Frontend environment
└── package.json
```

## �  Configuration

### Backend Configuration (backend/.env)

```env
PORT=5001
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=psg_lab_track
DB_USER=postgres
DB_PASSWORD=your_password_here

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:8080
```

### Frontend Configuration (.env)

```env
VITE_API_URL=http://localhost:5001/api
```

## 🗄️ Database Schema

The application uses 5 main tables:

1. **departments** - Academic departments
2. **users** - System users with roles
3. **labs** - Laboratory information
4. **equipment** - Equipment inventory
5. **verifications** - Verification records

### Database Commands

```bash
# Test database connection
npm run test-db

# Run migrations (create tables)
npm run migrate

# Seed sample data
npm run seed

# Clear all data (keep departments)
npm run clear:keep-depts

# Clear everything
npm run clear
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Equipment
- `GET /api/equipment` - List all equipment
- `GET /api/equipment/:id` - Get equipment by ID
- `GET /api/equipment/qr/:qrCode` - Get by QR code
- `POST /api/equipment` - Create equipment
- `PUT /api/equipment/:id` - Update equipment
- `DELETE /api/equipment/:id` - Delete equipment

### Labs
- `GET /api/labs` - List all labs
- `GET /api/labs/:id` - Get lab by ID
- `POST /api/labs` - Create lab
- `PUT /api/labs/:id` - Update lab

### Verifications
- `GET /api/verifications` - List verifications
- `POST /api/verifications` - Create verification
- `GET /api/verifications/monthly-status` - Monthly stats

### Dashboard
- `GET /api/dashboard/overview` - Statistics
- `GET /api/dashboard/recent-activity` - Recent activity

### Users
- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Departments
- `GET /api/departments` - List all departments

## 👥 User Roles & Permissions

### PRINCIPAL (Full Access)
- ✅ All features
- ✅ Create/Edit/Delete everything
- ✅ User management
- ✅ System settings

### HOD (Department Management)
- ✅ Department equipment
- ✅ Department labs
- ✅ Department users
- ✅ Create/Edit operations
- ❌ Delete users

### FACULTY (Lab Management)
- ✅ Assigned lab equipment
- ✅ Create/Edit equipment
- ✅ Verify equipment
- ❌ Delete equipment
- ❌ User management

### LAB_ASSISTANT (Verification)
- ✅ View equipment
- ✅ Verify equipment
- ✅ QR scanning
- ❌ Create/Edit equipment
- ❌ User management

## 🧪 Testing

### Manual Testing
1. Register a new user
2. Login with different roles
3. Create equipment
4. Generate QR codes
5. Scan QR codes
6. Verify equipment
7. View dashboard
8. Generate reports

### API Testing
```bash
# Health check
curl http://localhost:5001/health

# Login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"principal@psg.edu","password":"password123"}'
```

## 🐛 Troubleshooting

### Backend Issues

**Database connection failed**
- Check PostgreSQL is running
- Verify credentials in `backend/.env`
- Ensure database `psg_lab_track` exists

**Port already in use**
- Change `PORT` in `backend/.env`
- Update `VITE_API_URL` in frontend `.env`

**Migration errors**
- Drop and recreate database
- Run migrations again: `npm run migrate`

### Frontend Issues

**API connection refused**
- Ensure backend is running on port 5001
- Check `VITE_API_URL` in `.env`
- Verify CORS settings in backend

**Login not working**
- Check backend is running
- Verify database is seeded: `npm run seed`
- Clear browser cache and localStorage

## 📦 Production Deployment

### Backend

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

### Frontend

1. **Update API URL**
```env
VITE_API_URL=https://your-backend-api.com/api
```

2. **Build for production**
```bash
npm run build
```

3. **Deploy the `dist` folder** to your hosting service (Vercel, Netlify, etc.)

## 🔒 Security

- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- Role-based access control
- SQL injection prevention (parameterized queries)
- CORS protection
- Environment variable protection

## 📝 Scripts Reference

### Backend Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run migrate      # Run database migrations
npm run seed         # Seed sample data
npm run clear        # Clear all data
npm run test-db      # Test database connection
```

### Frontend Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Built with ❤️ for PSG College of Technology

## 🙏 Acknowledgments

- PSG College of Technology
- All contributors and testers
- Open source community

## 📞 Support

For issues or questions:
1. Check the documentation
2. Review error logs
3. Check API responses
4. Verify database connection

## 🔗 Links

- [Documentation](./SETUP_GUIDE.md)
- [API Documentation](./backend/API_DOCUMENTATION.md)
- [Deployment Guide](./DEPLOYMENT_CHECKLIST.md)

---

**⭐ Star this repo if you find it helpful!**

Made with ❤️ using React, Node.js, and PostgreSQL
