# 🔧 Registration Page Fix

## ✅ What Was Fixed

1. **Added redirect logic** - If already logged in, redirect to dashboard
2. **Added useAuthStore** - Check authentication status
3. **Fixed navigation** - Proper routing for register page

## 🐛 Common Issues & Solutions

### Issue 1: Register page redirects to login immediately

**Cause:** You're already logged in

**Solution:** 
1. Logout first
2. Then go to /register
3. Or clear localStorage:
   ```javascript
   localStorage.clear()
   ```

### Issue 2: Backend not responding

**Cause:** Backend not running or wrong port

**Solution:**
1. Check backend is running: http://localhost:5001/health
2. If not, start it:
   ```bash
   cd backend
   npm run dev
   ```

### Issue 3: Departments not loading

**Cause:** Backend API not accessible

**Solution:**
1. Check backend is running
2. Check CORS is configured for port 8080
3. Check browser console (F12) for errors

### Issue 4: Registration fails

**Cause:** Various reasons

**Solutions:**
- Check all required fields are filled
- Password must be 6+ characters
- Email must be unique
- Backend must be running

## 🧪 Test Registration

### Step 1: Logout (if logged in)
1. Click your profile
2. Click "Logout"
3. Or clear localStorage in browser console:
   ```javascript
   localStorage.clear()
   location.reload()
   ```

### Step 2: Go to Register Page
```
http://localhost:8080/register
```

### Step 3: Fill the Form
```
Full Name: Test User
Email: testuser@psg.edu
Password: test123456
Confirm Password: test123456
Role: Lab Assistant
Phone: 9876543210 (optional)
Department: Select any (optional)
```

### Step 4: Submit
- Click "Create Account"
- Should auto-login
- Redirect to dashboard

## 🔍 Debug Steps

### 1. Check if backend is running
```bash
# In browser or curl
http://localhost:5001/health
```

Should return:
```json
{"status":"ok","timestamp":"..."}
```

### 2. Check departments endpoint
```bash
# In browser (need to be logged in) or curl
http://localhost:5001/api/departments
```

### 3. Check browser console
1. Press F12
2. Go to Console tab
3. Look for errors
4. Check Network tab for failed requests

### 4. Check if you're already logged in
```javascript
// In browser console
console.log(localStorage.getItem('token'))
console.log(localStorage.getItem('user'))
```

If you see values, you're logged in. Logout first.

## ✅ Correct Flow

### When NOT logged in:
1. Go to /register → Shows registration form ✅
2. Go to /login → Shows login form ✅

### When logged in:
1. Go to /register → Redirects to /dashboard ✅
2. Go to /login → Redirects to /dashboard ✅
3. Go to / → Redirects to /dashboard ✅

## 🚀 Quick Test

### Test 1: Register New User
```bash
# 1. Clear storage
localStorage.clear()

# 2. Go to register
http://localhost:8080/register

# 3. Fill form and submit
# Should auto-login and go to dashboard
```

### Test 2: Login Existing User
```bash
# 1. Logout
# 2. Go to login
http://localhost:8080/login

# 3. Use demo account
Email: principal@psg.edu
Password: password123

# Should login and go to dashboard
```

## 📝 Registration API Call

When you submit registration, it calls:
```
POST http://localhost:5001/api/auth/register

Body:
{
  "name": "Test User",
  "email": "testuser@psg.edu",
  "password": "test123456",
  "role": "LAB_ASSISTANT",
  "phone": "9876543210",
  "departmentId": "dept-1"
}

Response:
{
  "user": { ... },
  "token": "..."
}
```

## 🎯 Checklist

Before testing registration:

- [ ] Backend is running (port 5001)
- [ ] Frontend is running (port 8080)
- [ ] You are logged out
- [ ] Browser console shows no errors
- [ ] http://localhost:5001/health works
- [ ] Clear localStorage if needed

## 💡 Pro Tips

1. **Use Incognito Mode** - Fresh session, no cached data
2. **Check Network Tab** - See actual API calls
3. **Check Console** - See JavaScript errors
4. **Use Demo Accounts** - Test login first before registration

## 🆘 Still Not Working?

1. **Restart both servers**
   ```bash
   # Stop both (Ctrl+C)
   # Start backend
   cd backend && npm run dev
   # Start frontend (new terminal)
   cd .. && npm run dev
   ```

2. **Clear everything**
   ```javascript
   localStorage.clear()
   sessionStorage.clear()
   location.reload()
   ```

3. **Check backend logs**
   - Look at backend terminal
   - Should show incoming requests
   - Check for errors

4. **Verify database**
   ```bash
   cd backend
   npm run test-db
   ```

## ✅ Success Indicators

When registration works:
- ✅ Form submits without errors
- ✅ Toast shows "Registration successful!"
- ✅ Auto-login happens
- ✅ Redirects to dashboard
- ✅ User info shows in header
- ✅ Can access all features

---

**Try logging out first, then accessing /register!**
