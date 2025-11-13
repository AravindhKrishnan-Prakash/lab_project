# 🗑️ Clear Database Guide

## 📋 Available Commands

### Option 1: Clear Everything (Recommended)
```bash
npm run clear:keep-depts
```
**Removes:**
- ✅ All users (demo accounts)
- ✅ All labs
- ✅ All equipment
- ✅ All verifications

**Keeps:**
- ✅ Departments (CSE, ECE, MECH, EEE)

**Why keep departments?**
- Registration page needs departments
- Users can select department during registration
- Saves time re-adding departments

---

### Option 2: Clear Absolutely Everything
```bash
npm run clear
```
**Removes:**
- ✅ All users
- ✅ All labs
- ✅ All equipment
- ✅ All verifications
- ✅ All departments

**Use this if:**
- You want to start completely fresh
- You want to add your own departments
- You're testing from scratch

---

## 🚀 How to Clear Database

### Step 1: Stop Backend Server
In the backend terminal, press `Ctrl+C` to stop the server.

### Step 2: Run Clear Command
```bash
cd C:\Users\aravi\Lab\psg-lab-track\backend
npm run clear:keep-depts
```

**Expected Output:**
```
🗑️  Clearing database (keeping departments)...

✅ Deleted 2 verifications
✅ Deleted 3 equipment items
✅ Deleted 3 labs
✅ Deleted 5 users
✅ Kept 4 departments

✅ Database cleared successfully!

📊 Current state:
   Departments: 4 (kept)
   Users: 0
   Labs: 0
   Equipment: 0
   Verifications: 0

💡 Database is ready for fresh data.
```

### Step 3: Restart Backend Server
```bash
npm run dev
```

---

## ✅ After Clearing

### What You Can Do:

1. **Register New Users**
   - Go to: http://localhost:8080/register
   - Create your first user account
   - Select department from dropdown

2. **Login with New Account**
   - Use the email and password you registered
   - Access the dashboard

3. **Add Fresh Data**
   - Create labs
   - Add equipment
   - Start verifications

---

## 🔄 Complete Fresh Start

If you want to start completely fresh:

```bash
# 1. Stop backend (Ctrl+C)

# 2. Clear everything
npm run clear

# 3. Re-add departments (optional)
# You can add them through the app or re-seed:
npm run seed

# 4. Or just clear and keep departments
npm run clear:keep-depts

# 5. Restart backend
npm run dev
```

---

## 📊 Verify Database is Clear

### Option 1: Use test-db command
```bash
npm run test-db
```

Should show:
```
📈 Record counts:
   Departments: 4 (or 0 if cleared all)
   Users: 0
   Labs: 0
   Equipment: 0
   Verifications: 0
```

### Option 2: Check in pgAdmin
1. Open pgAdmin
2. Navigate to: Databases → psg_lab_track → Schemas → public → Tables
3. Right-click each table → View/Edit Data → All Rows
4. Should see 0 rows (except departments if kept)

---

## 🎯 Common Scenarios

### Scenario 1: Remove Demo Data, Keep Structure
```bash
npm run clear:keep-depts
```
✅ Best for production
✅ Departments remain for registration
✅ Ready for real users

### Scenario 2: Complete Reset
```bash
npm run clear
npm run seed
```
✅ Back to demo state
✅ All demo accounts restored
✅ Sample data restored

### Scenario 3: Fresh Install
```bash
npm run clear
```
✅ Completely empty
✅ Add your own departments
✅ Build from scratch

---

## ⚠️ Important Notes

### Before Clearing:
- ⚠️ **This action cannot be undone!**
- ⚠️ All data will be permanently deleted
- ⚠️ Make sure you have backups if needed
- ⚠️ Stop the backend server first

### After Clearing:
- ✅ Database structure remains intact (tables exist)
- ✅ You can immediately register new users
- ✅ No need to run migrations again
- ✅ Backend will work normally

---

## 🔐 First User After Clearing

After clearing, register your first user:

1. **Go to Registration**
   ```
   http://localhost:8080/register
   ```

2. **Create Admin Account**
   ```
   Full Name: Your Name
   Email: admin@psg.edu
   Password: your_secure_password
   Role: PRINCIPAL (for full access)
   Department: Select any
   ```

3. **Login**
   - Use your new credentials
   - You now have full access
   - Start adding data

---

## 📝 Quick Commands Reference

```bash
# Clear but keep departments (recommended)
npm run clear:keep-depts

# Clear everything
npm run clear

# Check database status
npm run test-db

# Re-add demo data
npm run seed

# Start server
npm run dev
```

---

## 🆘 Troubleshooting

### Error: "Cannot delete due to foreign key constraint"
**Solution:** The script handles this automatically by deleting in correct order.

### Error: "Database connection failed"
**Solution:** 
1. Check PostgreSQL is running
2. Verify credentials in .env
3. Run: `npm run test-db`

### Want to undo the clear?
**Solution:**
```bash
npm run seed
```
This will restore all demo data.

---

## ✅ Verification Checklist

After clearing:
- [ ] Backend stopped
- [ ] Clear command executed successfully
- [ ] Database shows 0 records (except departments)
- [ ] Backend restarted
- [ ] Can access registration page
- [ ] Departments load in dropdown
- [ ] Can register new user
- [ ] Can login with new user
- [ ] Dashboard loads (empty)

---

## 🎉 Success!

Your database is now clean and ready for production use!

**Next Steps:**
1. Register your first user
2. Create labs
3. Add equipment
4. Start using the system

---

**Ready to clear? Run: `npm run clear:keep-depts`** 🗑️
