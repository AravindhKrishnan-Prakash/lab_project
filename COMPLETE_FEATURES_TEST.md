# ✅ Complete Features Test Guide

## 🎯 Complete Flow Testing

This guide will help you test every feature for all user roles.

---

## 1️⃣ REGISTRATION FLOW

### Test New User Registration

1. **Access Registration Page**
   - Go to: http://localhost:5173/register
   - Or click "Register" link on login page

2. **Fill Registration Form**
   ```
   Full Name: Test User
   Email: testuser@psg.edu
   Password: test123456
   Confirm Password: test123456
   Role: Lab Assistant (or any role)
   Phone: 9876543210 (optional)
   Department: Select any (optional)
   ```

3. **Submit Registration**
   - Click "Create Account"
   - Should automatically login
   - Redirect to dashboard

4. **Verify Registration**
   - Check you're logged in
   - See dashboard with your name
   - Token stored in localStorage

---

## 2️⃣ LOGIN FLOW

### Test Existing User Login

1. **Access Login Page**
   - Go to: http://localhost:5173/login
   - Or logout and return to login

2. **Test with Demo Accounts**

   **Principal (Full Access):**
   ```
   Email: principal@psg.edu
   Password: password123
   ```

   **HOD (Department Management):**
   ```
   Email: hod.cse@psg.edu
   Password: password123
   ```

   **Faculty (Lab Management):**
   ```
   Email: faculty.cse@psg.edu
   Password: password123
   ```

   **Lab Assistant (Verification):**
   ```
   Email: lab.cse@psg.edu
   Password: password123
   ```

3. **Verify Login**
   - Successful login redirects to dashboard
   - User info displayed in header
   - Navigation menu visible

---

## 3️⃣ ROLE-BASED FEATURES

### 👑 PRINCIPAL (Full Access)

**Can Access:**
- ✅ Dashboard - View all statistics
- ✅ Equipment - Full CRUD operations
- ✅ Labs - View and manage all labs
- ✅ Verifications - Create and view all
- ✅ Users - Full user management
- ✅ Reports - Generate all reports
- ✅ Calendar - View schedules
- ✅ Settings - System settings

**Test Actions:**
1. Create new equipment
2. Edit any equipment
3. Delete equipment
4. Create new user
5. Edit user roles
6. Delete users
7. View all departments
8. Generate reports

---

### 👔 HOD (Head of Department)

**Can Access:**
- ✅ Dashboard - Department statistics
- ✅ Equipment - Manage department equipment
- ✅ Labs - Manage department labs
- ✅ Verifications - Department verifications
- ✅ Users - Manage department users
- ✅ Reports - Department reports
- ✅ Calendar - Department schedules

**Cannot:**
- ❌ Delete users (Principal only)
- ❌ Access other departments' data

**Test Actions:**
1. Create equipment in your department
2. Edit equipment in your department
3. Create users in your department
4. View department labs
5. Generate department reports

---

### 👨‍🏫 FACULTY

**Can Access:**
- ✅ Dashboard - Lab statistics
- ✅ Equipment - Manage assigned lab equipment
- ✅ Labs - View assigned labs
- ✅ Verifications - Create verifications
- ✅ Reports - Lab reports
- ✅ Calendar - Lab schedules

**Cannot:**
- ❌ Delete equipment
- ❌ Manage users
- ❌ Access other labs' equipment

**Test Actions:**
1. Create equipment in assigned lab
2. Edit equipment in assigned lab
3. Verify equipment
4. View lab details
5. Generate lab reports

---

### 🔧 LAB ASSISTANT

**Can Access:**
- ✅ Dashboard - Basic statistics
- ✅ Equipment - View equipment
- ✅ Labs - View labs
- ✅ Verifications - Create verifications (main role)
- ✅ Calendar - View schedules

**Cannot:**
- ❌ Create/Edit/Delete equipment
- ❌ Manage users
- ❌ Manage labs
- ❌ Delete anything

**Test Actions:**
1. View equipment list
2. Scan QR code
3. Create verification
4. Update equipment status via verification
5. View verification history

---

## 4️⃣ EQUIPMENT MANAGEMENT

### Create Equipment

1. **Navigate to Equipment**
   - Click "Equipment" in sidebar
   - Click "Add Equipment" button

2. **Fill Equipment Form**
   ```
   Name: Dell OptiPlex 9020
   Make: Dell
   Serial Number: SN-DELL-9020-001
   Model Number: OptiPlex 9020
   Purchase Date: 2024-01-15
   Cost: 45000
   Funding Source: College Fund
   Stock Page No: P-001
   Stock Serial No: SS-001
   Block: A
   Hall No: 101
   Physical Presence: Yes
   Working Status: Working
   Lab: Select lab
   Faculty In Charge: Select faculty
   ```

3. **Submit**
   - Click "Create Equipment"
   - QR code automatically generated
   - Redirects to equipment list

### View Equipment

1. **Equipment List**
   - See all equipment
   - Search by name/serial
   - Filter by status
   - Filter by lab

2. **Equipment Details**
   - Click on any equipment
   - View complete information
   - See QR code
   - View verification history

### Edit Equipment

1. **From Equipment Details**
   - Click "Edit" button
   - Update any field
   - Click "Update Equipment"

### Delete Equipment

1. **From Equipment Details**
   - Click "Delete" button (HOD/Principal only)
   - Confirm deletion

---

## 5️⃣ QR CODE SYSTEM

### Generate QR Code

1. **Automatic Generation**
   - QR code created when equipment is added
   - Unique code for each equipment

2. **View QR Code**
   - Go to equipment details
   - See QR code displayed
   - Download/Print option

### Scan QR Code

1. **Access Scanner**
   - Click "Verification" → "Scan QR"
   - Allow camera access

2. **Scan Equipment**
   - Point camera at QR code
   - Equipment details load automatically

3. **Create Verification**
   - Update status
   - Add remarks
   - Submit verification

---

## 6️⃣ VERIFICATION SYSTEM

### Create Verification

1. **Manual Verification**
   - Go to Equipment Details
   - Click "Verify Equipment"
   - Fill verification form:
     ```
     Status: Verified/Pending/Missing/Damaged
     Physical Presence: Yes/No
     Working Status: Working/Not Working/Repairable/To Be Scrapped
     Remarks: Optional notes
     ```
   - GPS location captured automatically
   - Submit

2. **QR Scan Verification**
   - Scan QR code
   - Equipment loads
   - Fill verification form
   - Submit

### View Verifications

1. **Verification List**
   - Click "Verification" in sidebar
   - See all verifications
   - Filter by date
   - Filter by status
   - Filter by equipment

2. **Verification History**
   - Go to Equipment Details
   - Scroll to "Verification History"
   - See all past verifications

---

## 7️⃣ LAB MANAGEMENT

### View Labs

1. **Labs List**
   - Click "Labs" in sidebar
   - See all labs
   - View lab details:
     - Name
     - Lab Code
     - Block & Hall
     - Capacity
     - Department
     - In-charge

2. **Lab Details**
   - Click on any lab
   - View complete information
   - See equipment count
   - View equipment list

### Create Lab (HOD/Principal)

1. **Add Lab**
   - Click "Add Lab" button
   - Fill form:
     ```
     Name: AI & ML Lab
     Lab Code: CSE-LAB-04
     Block: B
     Hall No: 201
     Floor: 2
     Capacity: 50
     Department: Select department
     In Charge: Select faculty
     ```
   - Submit

---

## 8️⃣ USER MANAGEMENT

### View Users (All Roles)

1. **Users List**
   - Click "Users" in sidebar
   - See all users
   - View user details:
     - Name
     - Email
     - Role
     - Department

### Create User (HOD/Principal)

1. **Add User**
   - Click "Add User" button
   - Fill form:
     ```
     Name: New User
     Email: newuser@psg.edu
     Password: password123
     Role: Select role
     Phone: Optional
     Department: Optional
     ```
   - Submit

### Edit User (HOD/Principal)

1. **Update User**
   - Click on user
   - Click "Edit"
   - Update fields
   - Submit

### Delete User (Principal Only)

1. **Remove User**
   - Click on user
   - Click "Delete"
   - Confirm deletion

---

## 9️⃣ DASHBOARD & ANALYTICS

### View Statistics

1. **Dashboard Cards**
   - Total Equipment
   - Verified This Month
   - Pending Verifications
   - Needs Attention

2. **Charts**
   - Equipment Status Distribution (Pie Chart)
   - Monthly Verification Trend (Line Chart)

3. **Recent Activity**
   - Latest verifications
   - Recent equipment additions

---

## 🔟 REPORTS

### Generate Reports

1. **Equipment Reports**
   - Filter by department
   - Filter by lab
   - Filter by status
   - Filter by date range
   - Export to PDF/Excel

2. **Verification Reports**
   - Filter by date range
   - Filter by status
   - Filter by lab
   - Export data

---

## 1️⃣1️⃣ CALENDAR

### View Schedule

1. **Calendar View**
   - Click "Calendar" in sidebar
   - See verification schedules
   - View monthly/weekly view
   - See upcoming verifications

---

## 1️⃣2️⃣ SETTINGS

### User Settings

1. **Profile Settings**
   - Update name
   - Update phone
   - Change password
   - Update avatar

2. **System Settings (Principal)**
   - Configure system
   - Manage departments
   - System preferences

---

## ✅ COMPLETE TEST CHECKLIST

### Registration & Authentication
- [ ] Register new user
- [ ] Login with new user
- [ ] Login with Principal
- [ ] Login with HOD
- [ ] Login with Faculty
- [ ] Login with Lab Assistant
- [ ] Logout functionality
- [ ] Token persistence
- [ ] Auto-redirect on auth

### Equipment Management
- [ ] Create equipment
- [ ] View equipment list
- [ ] View equipment details
- [ ] Edit equipment
- [ ] Delete equipment (HOD/Principal)
- [ ] Search equipment
- [ ] Filter by status
- [ ] Filter by lab
- [ ] QR code generation

### Verification System
- [ ] Create manual verification
- [ ] Scan QR code
- [ ] Create verification from scan
- [ ] View verification list
- [ ] View verification history
- [ ] Filter verifications
- [ ] GPS location capture

### Lab Management
- [ ] View labs list
- [ ] View lab details
- [ ] Create lab (HOD/Principal)
- [ ] Edit lab (HOD/Principal)
- [ ] View lab equipment

### User Management
- [ ] View users list
- [ ] Create user (HOD/Principal)
- [ ] Edit user (HOD/Principal)
- [ ] Delete user (Principal)
- [ ] View user details

### Dashboard & Reports
- [ ] View dashboard statistics
- [ ] View charts
- [ ] View recent activity
- [ ] Generate equipment report
- [ ] Generate verification report
- [ ] Export reports

### Role-Based Access
- [ ] Principal - Full access
- [ ] HOD - Department access
- [ ] Faculty - Lab access
- [ ] Lab Assistant - Verification access
- [ ] Proper permission checks

---

## 🐛 Common Issues & Solutions

### Issue: Cannot register
**Solution:** Check backend is running on port 5000

### Issue: Login fails
**Solution:** Verify credentials, check database has users

### Issue: QR scanner not working
**Solution:** Allow camera permissions in browser

### Issue: Cannot create equipment
**Solution:** Check user role has permission (Faculty+)

### Issue: Cannot see all equipment
**Solution:** Check role-based filters are working

---

## 🎉 Success Criteria

✅ All registration flows work
✅ All login flows work
✅ All 4 roles have correct permissions
✅ Equipment CRUD works for authorized roles
✅ QR code generation works
✅ QR code scanning works
✅ Verification system works
✅ Lab management works
✅ User management works
✅ Dashboard shows correct data
✅ Reports generate correctly
✅ Role-based access control works
✅ No unauthorized access possible

---

**🎯 Test all features with all roles to ensure complete functionality!**
