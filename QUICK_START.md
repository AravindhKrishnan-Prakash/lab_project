# 🚀 Quick Start Guide - PSG Lab Track

## Prerequisites Check

✅ Node.js installed? → `node --version` (need v18+)  
✅ PostgreSQL installed? → `psql --version` (need v14+)  
✅ PostgreSQL running? → Check your services

---

## 🎯 Super Quick Setup (Windows)

### Option 1: Automated Setup (Recommended)

1. **Setup Backend**
```bash
cd psg-lab-track\backend
setup.bat
```

2. **Start Everything**
```bash
cd ..
START_ALL.bat
```

3. **Open Browser**: http://localhost:5173

4. **Login**: 
   - Email: `principal@psg.edu`
   - Password: `password123`

---

## 🎯 Manual Setup (All Platforms)

### Step 1: Backend Setup
```bash
# Navigate to backend
cd psg-lab-track/backend

# Install dependencies
npm install

# Create database (PostgreSQL must be running)
psql -U postgres -c "CREATE DATABASE psg_lab_track;"

# Run migrations
npm run migrate

# Seed database
npm run seed

# Start backend server
npm run dev
```

**Expected Output:**
```
✅ Database connected successfully
🚀 Server running on port 5000
```

### Step 2: Frontend Setup (New Terminal)
```bash
# Navigate to project root
cd psg-lab-track

# Install dependencies
npm install

# Start frontend server
npm run dev
```

**Expected Output:**
```
➜  Local:   http://localhost:5173/
```

### Step 3: Access Application
Open browser: **http://localhost:5173**

---

## 🔑 Test Credentials

| Role | Email | Password |
|------|-------|----------|
| **Principal** | principal@psg.edu | password123 |
| **HOD** | hod.cse@psg.edu | password123 |
| **Faculty** | faculty.cse@psg.edu | password123 |
| **Lab Assistant** | lab.cse@psg.edu | password123 |

---

## 🎨 What You Can Do

### As Principal (Full Access)
- ✅ View dashboard with analytics
- ✅ Manage all equipment
- ✅ Manage all labs
- ✅ Manage all users
- ✅ View all reports
- ✅ Verify equipment

### As HOD
- ✅ Manage department equipment
- ✅ Manage department labs
- ✅ Create/edit users in department
- ✅ View department reports

### As Faculty
- ✅ Manage equipment in assigned labs
- ✅ Create new equipment
- ✅ Verify equipment
- ✅ View lab reports

### As Lab Assistant
- ✅ Verify equipment via QR scan
- ✅ View equipment details
- ✅ Update verification status

---

## 🔍 Quick Feature Tour

### 1. Dashboard
- View total equipment count
- See verification statistics
- Check equipment status distribution
- View recent activity

### 2. Equipment Management
- **List View**: Browse all equipment
- **Create**: Add new equipment (auto-generates QR code)
- **Details**: View complete equipment information
- **Edit**: Update equipment details
- **Delete**: Remove equipment (HOD+)

### 3. QR Code Verification
- **Scan**: Use camera to scan QR code
- **Verify**: Update equipment status
- **Location**: GPS coordinates captured
- **History**: View verification history

### 4. Labs
- View all laboratories
- See equipment count per lab
- Check lab details (block, hall, capacity)
- View faculty in-charge

### 5. Users
- List all system users
- Create new users (HOD+)
- Assign roles and departments
- Edit user details

---

## 🐛 Troubleshooting

### Backend won't start?

**Problem**: Database connection error
```bash
# Check if PostgreSQL is running
pg_isready -U postgres

# If not running, start PostgreSQL service
# Windows: Services → PostgreSQL → Start
# Linux: sudo systemctl start postgresql
# Mac: brew services start postgresql
```

**Problem**: Port 5000 already in use
```bash
# Change port in backend/.env
PORT=5001

# Update frontend .env
VITE_API_URL=http://localhost:5001/api
```

### Frontend won't start?

**Problem**: Dependencies not installed
```bash
npm install
```

**Problem**: Can't connect to backend
```bash
# Check backend is running on port 5000
# Check .env file has correct API URL
VITE_API_URL=http://localhost:5000/api
```

### Login not working?

**Problem**: Database not seeded
```bash
cd backend
npm run seed
```

**Problem**: Wrong credentials
- Use exact credentials from table above
- Email is case-sensitive
- Password: `password123`

### Database issues?

**Problem**: Tables don't exist
```bash
cd backend
npm run migrate
```

**Problem**: Need fresh start
```bash
# Drop and recreate database
psql -U postgres -c "DROP DATABASE psg_lab_track;"
psql -U postgres -c "CREATE DATABASE psg_lab_track;"

# Run migrations and seed
npm run migrate
npm run seed
```

---

## 📱 API Testing

### Health Check
```bash
curl http://localhost:5000/health
```

### Login Test
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"principal@psg.edu","password":"password123"}'
```

### Get Equipment (with token)
```bash
curl http://localhost:5000/api/equipment \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📂 Important Files

### Configuration
- `backend/.env` - Backend configuration
- `.env` - Frontend configuration

### Database
- `backend/src/db/migrate.ts` - Database schema
- `backend/src/db/seed.ts` - Sample data

### API
- `backend/src/server.ts` - Main server
- `backend/src/routes/` - API routes
- `backend/src/controllers/` - Business logic

### Frontend
- `src/pages/` - Page components
- `src/lib/api.ts` - API client
- `src/stores/` - State management

---

## 🎓 Next Steps

1. **Explore the Dashboard** - See analytics and statistics
2. **Create Equipment** - Add new equipment with QR codes
3. **Scan QR Code** - Test verification system
4. **Manage Users** - Create users with different roles
5. **View Reports** - Generate equipment reports
6. **Check Calendar** - View verification schedules

---

## 📚 More Documentation

- **Detailed Setup**: See `SETUP_GUIDE.md`
- **Project Overview**: See `PROJECT_SUMMARY.md`
- **Backend API**: See `backend/README.md`

---

## 🆘 Need Help?

1. Check error messages in terminal
2. Review browser console (F12)
3. Check backend logs
4. Verify database connection
5. Ensure all services are running

---

## ✅ Success Checklist

- [ ] PostgreSQL is running
- [ ] Backend server started (port 5000)
- [ ] Frontend server started (port 5173)
- [ ] Can access http://localhost:5173
- [ ] Can login with test credentials
- [ ] Dashboard loads with data
- [ ] Can view equipment list
- [ ] Can create new equipment

---

**🎉 You're all set! Happy tracking!**
