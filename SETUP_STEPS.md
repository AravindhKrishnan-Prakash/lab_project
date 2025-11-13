# 🚀 Complete Setup Steps - PSG Lab Track

Follow these steps exactly to get your application running.

---

## ✅ Step 1: Verify PostgreSQL Installation

Open Command Prompt and run:
```bash
psql --version
```

**Expected output:** `psql (PostgreSQL) 14.x` or higher

**If not installed:** Download from https://www.postgresql.org/download/windows/

---

## ✅ Step 2: Open pgAdmin

1. Search for "pgAdmin 4" in Windows Start Menu
2. Open it (opens in browser)
3. Enter your PostgreSQL password when prompted

---

## ✅ Step 3: Create Database in pgAdmin

1. In left sidebar, expand **"Servers"** → **"PostgreSQL 14"**
2. Right-click on **"Databases"**
3. Select **"Create"** → **"Database..."**
4. Enter database name: **`psg_lab_track`**
5. Click **"Save"**

✅ You should now see `psg_lab_track` in the Databases list

---

## ✅ Step 4: Update Backend Configuration

1. Open file: **`psg-lab-track/backend/.env`**
2. Update the `DB_PASSWORD` line with your PostgreSQL password:

```env
DB_PASSWORD=your_actual_password_here
```

3. Save the file (Ctrl+S)

---

## ✅ Step 5: Install Backend Dependencies

Open Command Prompt or PowerShell:

```bash
cd psg-lab-track\backend
npm install
```

Wait for installation to complete...

---

## ✅ Step 6: Test Database Connection

```bash
npm run test-db
```

**Expected output:**
```
✅ Database connection successful!
⚠️  No tables found. Run migrations:
   npm run migrate
```

**If you see an error:** Check your password in `.env` file

---

## ✅ Step 7: Create Database Tables

```bash
npm run migrate
```

**Expected output:**
```
✅ Database connected successfully
✅ Database tables created successfully
Migration completed
```

---

## ✅ Step 8: Verify Tables in pgAdmin

1. In pgAdmin, expand: **Databases** → **psg_lab_track** → **Schemas** → **public** → **Tables**
2. You should see 5 tables:
   - ✅ departments
   - ✅ equipment
   - ✅ labs
   - ✅ users
   - ✅ verifications

---

## ✅ Step 9: Add Sample Data

```bash
npm run seed
```

**Expected output:**
```
✅ Database seeded successfully

📧 Test credentials:
Email: principal@psg.edu | Password: password123
Email: hod.cse@psg.edu | Password: password123
Email: faculty.cse@psg.edu | Password: password123
Email: lab.cse@psg.edu | Password: password123
```

---

## ✅ Step 10: Verify Data in pgAdmin

1. In pgAdmin, right-click on **"users"** table
2. Select **"View/Edit Data"** → **"All Rows"**
3. You should see 5 users

---

## ✅ Step 11: Start Backend Server

```bash
npm run dev
```

**Expected output:**
```
✅ Database connected successfully
✅ Database connection verified
🚀 Server running on port 5000
📍 Environment: development
🌐 CORS enabled for: http://localhost:5173
```

**✅ Keep this terminal window open!**

---

## ✅ Step 12: Install Frontend Dependencies

Open a **NEW** Command Prompt window:

```bash
cd psg-lab-track
npm install
```

---

## ✅ Step 13: Start Frontend Server

```bash
npm run dev
```

**Expected output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

**✅ Keep this terminal window open too!**

---

## ✅ Step 14: Open Application

1. Open your browser
2. Go to: **http://localhost:5173**
3. You should see the login page

---

## ✅ Step 15: Login

Use these credentials:
- **Email:** `principal@psg.edu`
- **Password:** `password123`

Click **"Sign In"**

---

## ✅ Step 16: Explore the Application

You should now see:
- ✅ Dashboard with statistics
- ✅ Equipment list
- ✅ Labs information
- ✅ Navigation menu

---

## 🎉 Success!

Your application is now running with:
- ✅ Backend API on port 5000
- ✅ Frontend on port 5173
- ✅ PostgreSQL database with sample data
- ✅ All features working

---

## 🔍 Quick Verification Checklist

Run this to verify everything:

```bash
# In backend folder
npm run test-db
```

Should show:
```
✅ Database connection successful!
📊 Tables found:
   ✅ departments
   ✅ equipment
   ✅ labs
   ✅ users
   ✅ verifications

📈 Record counts:
   Departments: 4
   Users: 5
   Labs: 3
   Equipment: 3
   Verifications: 2

✅ Database is ready!
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "Database connection failed"

**Solution:**
1. Check PostgreSQL is running (Services → postgresql-x64-14)
2. Verify password in `backend/.env`
3. Ensure database exists in pgAdmin

### Issue 2: "Port 5000 already in use"

**Solution:**
```bash
# Kill the process
taskkill /F /IM node.exe

# Or change port in backend/.env
PORT=5001
```

### Issue 3: "Cannot find module"

**Solution:**
```bash
# Reinstall dependencies
cd psg-lab-track\backend
rm -rf node_modules
npm install
```

### Issue 4: Login not working

**Solution:**
1. Check backend is running (should see "Server running on port 5000")
2. Check browser console (F12) for errors
3. Verify database has users: `npm run test-db`

### Issue 5: "ECONNREFUSED"

**Solution:**
- Backend is not running
- Start it: `cd backend && npm run dev`

---

## 📝 Summary of Commands

### Backend Setup
```bash
cd psg-lab-track\backend
npm install                 # Install dependencies
npm run test-db            # Test database connection
npm run migrate            # Create tables
npm run seed               # Add sample data
npm run dev                # Start server
```

### Frontend Setup
```bash
cd psg-lab-track
npm install                # Install dependencies
npm run dev                # Start server
```

---

## 🎯 What You Have Now

✅ **Complete Backend API**
- 28 API endpoints
- JWT authentication
- Role-based authorization
- PostgreSQL database

✅ **Modern Frontend**
- React + TypeScript
- Beautiful UI with Tailwind CSS
- Real-time updates

✅ **Features**
- User authentication
- Equipment management
- QR code generation
- Verification system
- Dashboard analytics
- User management

---

## 📚 Next Steps

1. **Explore Features:**
   - Create new equipment
   - Generate QR codes
   - Verify equipment
   - View reports

2. **Test Different Roles:**
   - Login as HOD: `hod.cse@psg.edu`
   - Login as Faculty: `faculty.cse@psg.edu`
   - Login as Lab Assistant: `lab.cse@psg.edu`

3. **Customize:**
   - Add your own departments
   - Create your labs
   - Add your equipment

---

## 🆘 Need Help?

1. Check error messages in terminal
2. Check browser console (F12)
3. Run `npm run test-db` to verify database
4. Review this guide again

---

**🎉 Congratulations! Your PSG Lab Track application is ready to use!**
