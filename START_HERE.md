# 🚀 START HERE - PSG Lab Track Setup

## Welcome! 👋

This is your complete guide to get PSG Lab Track running in minutes.

---

## 📋 What You Need

Before starting, make sure you have:

1. ✅ **PostgreSQL** installed (with pgAdmin)
2. ✅ **Node.js** installed (v18+)
3. ✅ Your PostgreSQL **password** ready

---

## 🎯 Quick Setup (3 Main Steps)

### Step 1: Setup Database (pgAdmin)

1. Open **pgAdmin 4**
2. Connect with your password
3. Right-click **"Databases"** → Create → Database
4. Name it: **`psg_lab_track`**
5. Click **Save**

✅ Done! Database created.

---

### Step 2: Setup Backend (Terminal)

Open Command Prompt and run these commands:

```bash
# Go to backend folder
cd psg-lab-track\backend

# Update password in .env file first!
# Open backend/.env and change DB_PASSWORD=your_password

# Install and setup
npm install
npm run migrate
npm run seed
npm run dev
```

✅ Done! Backend running on port 5000.

**Keep this terminal open!**

---

### Step 3: Setup Frontend (New Terminal)

Open a **NEW** Command Prompt and run:

```bash
# Go to project folder
cd psg-lab-track

# Install and start
npm install
npm run dev
```

✅ Done! Frontend running on port 5173.

**Keep this terminal open too!**

---

## 🌐 Access Your Application

Open browser and go to: **http://localhost:5173**

Login with:
- **Email:** `principal@psg.edu`
- **Password:** `password123`

---

## 🎉 That's It!

You should now see the dashboard with:
- Equipment statistics
- Charts and graphs
- Navigation menu
- All features working

---

## 📚 Need More Help?

Choose the guide that fits your needs:

### For Quick Setup
→ **[CHECKLIST.txt](CHECKLIST.txt)** - Simple checkbox list

### For Step-by-Step Instructions
→ **[SETUP_STEPS.md](SETUP_STEPS.md)** - Detailed walkthrough

### For Complete Information
→ **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Full documentation

### For API Reference
→ **[backend/API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md)** - Complete API docs

---

## 🐛 Having Issues?

### Database Connection Failed?
1. Check PostgreSQL is running
2. Verify password in `backend/.env`
3. Ensure database `psg_lab_track` exists

### Port Already in Use?
```bash
taskkill /F /IM node.exe
```
Then restart the servers.

### Login Not Working?
1. Check backend terminal shows "Server running"
2. Run: `cd backend && npm run test-db`
3. Check browser console (F12) for errors

---

## ✅ Quick Verification

Run this to check everything is working:

```bash
cd psg-lab-track\backend
npm run test-db
```

Should show:
```
✅ Database connection successful!
✅ Database is ready!
```

---

## 🔑 Test Accounts

Try logging in with different roles:

| Role | Email | Password |
|------|-------|----------|
| Principal | principal@psg.edu | password123 |
| HOD | hod.cse@psg.edu | password123 |
| Faculty | faculty.cse@psg.edu | password123 |
| Lab Assistant | lab.cse@psg.edu | password123 |

---

## 📊 What You Get

✅ **Complete Backend API**
- 28 REST endpoints
- JWT authentication
- PostgreSQL database
- Role-based access control

✅ **Modern Frontend**
- React + TypeScript
- Beautiful UI
- Real-time updates
- Responsive design

✅ **Features**
- Equipment management
- QR code generation & scanning
- Verification system
- Dashboard analytics
- User management
- Lab management
- Reports

---

## 🎯 Next Steps

1. **Explore the Dashboard** - See all statistics
2. **Create Equipment** - Add new items with QR codes
3. **Scan QR Codes** - Test verification system
4. **Manage Users** - Create users with different roles
5. **View Reports** - Generate equipment reports

---

## 📞 Support

If you get stuck:

1. Check the error message in terminal
2. Look at browser console (F12)
3. Review [SETUP_STEPS.md](SETUP_STEPS.md)
4. Check [CHECKLIST.txt](CHECKLIST.txt)

---

## 🎓 Documentation Index

All documentation files:

- **START_HERE.md** ← You are here
- **CHECKLIST.txt** - Quick checklist
- **SETUP_STEPS.md** - Detailed steps
- **QUICK_START.md** - 5-minute guide
- **SETUP_GUIDE.md** - Complete guide
- **PROJECT_SUMMARY.md** - Project overview
- **COMPLETION_SUMMARY.md** - What's included
- **DEPLOYMENT_CHECKLIST.md** - Production deployment
- **backend/README.md** - Backend documentation
- **backend/API_DOCUMENTATION.md** - API reference

---

## ⚡ Super Quick Commands

If you just want to start everything:

**Terminal 1 (Backend):**
```bash
cd psg-lab-track\backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd psg-lab-track
npm run dev
```

**Browser:**
```
http://localhost:5173
```

---

## 🏆 Success Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `psg_lab_track` created
- [ ] Backend `.env` file updated with password
- [ ] Backend dependencies installed
- [ ] Database tables created (migrate)
- [ ] Sample data added (seed)
- [ ] Backend server running (port 5000)
- [ ] Frontend dependencies installed
- [ ] Frontend server running (port 5173)
- [ ] Can access http://localhost:5173
- [ ] Can login successfully
- [ ] Dashboard shows data

---

<div align="center">

**🎉 Ready to start? Follow the 3 steps above! 🎉**

Built with ❤️ for PSG College of Technology

</div>
