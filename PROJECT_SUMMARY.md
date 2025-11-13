# PSG Lab Track - Project Summary

## 🎯 Project Overview

**PSG Lab Track** is a comprehensive Laboratory Equipment Management System designed for educational institutions to track, manage, and verify laboratory equipment efficiently.

## ✨ Key Features

### 1. **Authentication & Authorization**
- JWT-based secure authentication
- Role-based access control (RBAC)
- 4 user roles: Principal, HOD, Faculty, Lab Assistant
- Session management with token expiration

### 2. **Equipment Management**
- Complete CRUD operations for equipment
- QR code generation for each equipment
- Track equipment status (Working, Not Working, Repairable, To Be Scrapped)
- Physical presence tracking
- Purchase details and funding source tracking
- Stock register integration (page no, serial no)

### 3. **Laboratory Management**
- Manage multiple labs across departments
- Lab details: block, hall number, floor, capacity
- Faculty in-charge assignment
- Department-wise organization

### 4. **Verification System**
- QR code scanning for equipment verification
- GPS location tracking during verification
- Status updates with remarks
- Verification history tracking
- Monthly verification statistics

### 5. **Dashboard & Analytics**
- Real-time statistics
- Equipment status distribution
- Monthly verification trends
- Recent activity feed
- Needs attention alerts

### 6. **User Management**
- Create and manage users
- Role assignment
- Department association
- Profile management

### 7. **Reporting**
- Equipment reports
- Verification reports
- Department-wise reports
- Custom date range filtering

## 🏗️ Architecture

### Frontend Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: shadcn/ui (Radix UI components)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: Axios with React Query
- **Routing**: React Router v6
- **Forms**: React Hook Form with Zod validation
- **QR Code**: html5-qrcode, qrcode
- **Charts**: Recharts

### Backend Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Native pg driver with SQL queries
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **CORS**: cors middleware

### Database Schema

```
departments
├── id (PK)
├── name
├── code
└── created_at

users
├── id (PK)
├── email (unique)
├── password (hashed)
├── name
├── role
├── phone
├── department_id (FK)
├── avatar
├── created_at
└── updated_at

labs
├── id (PK)
├── name
├── lab_code (unique)
├── block
├── hall_no
├── floor
├── capacity
├── department_id (FK)
├── in_charge_id (FK)
├── created_at
└── updated_at

equipment
├── id (PK)
├── qr_code (unique)
├── name
├── make
├── serial_no
├── model_no
├── purchase_date
├── cost
├── funding_source
├── stock_page_no
├── stock_serial_no
├── block
├── hall_no
├── physical_presence
├── working_status
├── remarks
├── lab_id (FK)
├── faculty_in_charge_id (FK)
├── created_at
└── updated_at

verifications
├── id (PK)
├── equipment_id (FK)
├── verified_by_id (FK)
├── status
├── physical_presence
├── working_status
├── remarks
├── latitude
├── longitude
└── verified_at
```

## 📁 Project Structure

```
psg-lab-track/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/            # Database configuration
│   │   ├── controllers/       # Request handlers
│   │   │   ├── authController.ts
│   │   │   ├── equipmentController.ts
│   │   │   ├── labController.ts
│   │   │   ├── verificationController.ts
│   │   │   ├── dashboardController.ts
│   │   │   ├── userController.ts
│   │   │   └── departmentController.ts
│   │   ├── db/                # Database migrations & seeds
│   │   │   ├── migrate.ts
│   │   │   └── seed.ts
│   │   ├── middleware/        # Auth & error handling
│   │   │   ├── auth.ts
│   │   │   └── errorHandler.ts
│   │   ├── routes/            # API routes
│   │   │   ├── authRoutes.ts
│   │   │   ├── equipmentRoutes.ts
│   │   │   ├── labRoutes.ts
│   │   │   ├── verificationRoutes.ts
│   │   │   ├── dashboardRoutes.ts
│   │   │   ├── userRoutes.ts
│   │   │   └── departmentRoutes.ts
│   │   ├── types/             # TypeScript types
│   │   └── server.ts          # Main server file
│   ├── .env                   # Environment variables
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   ├── setup.bat              # Windows setup script
│   ├── setup.sh               # Linux/Mac setup script
│   └── README.md
│
├── src/                       # Frontend source
│   ├── components/           # React components
│   │   ├── layout/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── NavLink.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── StatusBadge.tsx
│   ├── data/                # Mock data
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utilities
│   │   ├── api.ts          # API client
│   │   ├── qrcode.ts
│   │   └── utils.ts
│   ├── pages/               # Page components
│   │   ├── DashboardPage.tsx
│   │   ├── EquipmentListPage.tsx
│   │   ├── EquipmentDetailsPage.tsx
│   │   ├── EquipmentCreatePage.tsx
│   │   ├── LabsPage.tsx
│   │   ├── VerificationListPage.tsx
│   │   ├── VerificationScanPage.tsx
│   │   ├── UsersPage.tsx
│   │   ├── ReportsPage.tsx
│   │   ├── CalendarPage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── LoginPage.tsx
│   ├── stores/              # Zustand stores
│   │   ├── authStore.ts
│   │   └── equipmentStore.ts
│   ├── types/               # TypeScript types
│   ├── App.tsx
│   └── main.tsx
│
├── .env                      # Frontend environment
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── START_ALL.bat            # Start all services (Windows)
├── SETUP_GUIDE.md           # Detailed setup instructions
└── PROJECT_SUMMARY.md       # This file
```

## 🔐 Security Features

1. **Password Security**
   - Bcrypt hashing with salt rounds
   - No plain text password storage

2. **JWT Authentication**
   - Secure token generation
   - Token expiration (7 days default)
   - Token verification on protected routes

3. **Authorization**
   - Role-based access control
   - Route-level permissions
   - API endpoint protection

4. **SQL Injection Prevention**
   - Parameterized queries
   - Input validation with Zod

5. **CORS Protection**
   - Configured allowed origins
   - Credential support

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Equipment (Protected)
- `GET /api/equipment` - List equipment (with filters)
- `GET /api/equipment/:id` - Get equipment details
- `GET /api/equipment/qr/:qrCode` - Get by QR code
- `POST /api/equipment` - Create equipment (Faculty+)
- `PUT /api/equipment/:id` - Update equipment (Faculty+)
- `DELETE /api/equipment/:id` - Delete equipment (HOD+)

### Labs (Protected)
- `GET /api/labs` - List labs
- `GET /api/labs/:id` - Get lab details
- `POST /api/labs` - Create lab (HOD+)
- `PUT /api/labs/:id` - Update lab (HOD+)

### Verifications (Protected)
- `GET /api/verifications` - List verifications
- `POST /api/verifications` - Create verification
- `GET /api/verifications/monthly-status` - Monthly stats

### Dashboard (Protected)
- `GET /api/dashboard/overview` - Statistics
- `GET /api/dashboard/recent-activity` - Recent activity

### Users (Protected)
- `GET /api/users` - List users
- `GET /api/users/:id` - Get user details
- `POST /api/users` - Create user (HOD+)
- `PUT /api/users/:id` - Update user (HOD+)
- `DELETE /api/users/:id` - Delete user (Principal)

### Departments (Protected)
- `GET /api/departments` - List departments

## 👥 User Roles & Permissions

### PRINCIPAL
- ✅ Full system access
- ✅ Manage all users
- ✅ Manage all departments
- ✅ Manage all labs
- ✅ Manage all equipment
- ✅ View all reports
- ✅ Delete users

### HOD (Head of Department)
- ✅ Manage department users
- ✅ Manage department labs
- ✅ Manage department equipment
- ✅ Create/update users
- ✅ View department reports
- ❌ Cannot delete users

### FACULTY
- ✅ Manage assigned lab equipment
- ✅ Create/update equipment
- ✅ Verify equipment
- ✅ View lab reports
- ❌ Cannot manage users
- ❌ Cannot manage labs

### LAB_ASSISTANT
- ✅ Verify equipment
- ✅ View equipment details
- ✅ View lab information
- ❌ Cannot create/update equipment
- ❌ Cannot manage users
- ❌ Cannot manage labs

## 📊 Sample Data

After seeding, the database contains:

**Departments:**
- Computer Science and Engineering (CSE)
- Electronics and Communication Engineering (ECE)
- Mechanical Engineering (MECH)
- Electrical and Electronics Engineering (EEE)

**Users:**
- Principal (principal@psg.edu)
- CSE HOD (hod.cse@psg.edu)
- CSE Faculty (faculty.cse@psg.edu)
- CSE Lab Assistant (lab.cse@psg.edu)
- ECE HOD (hod.ece@psg.edu)

**Labs:**
- Computer Networks Lab (CSE)
- Programming Lab (CSE)
- Digital Electronics Lab (ECE)

**Equipment:**
- Dell OptiPlex 7090 (Working)
- HP ProDesk 600 (Working)
- Cisco Router 2911 (Repairable)

## 🔧 Configuration

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=psg_lab_track
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📝 Development Workflow

1. **Start PostgreSQL** service
2. **Run Backend**: `cd backend && npm run dev`
3. **Run Frontend**: `npm run dev`
4. **Access Application**: http://localhost:5173
5. **Login** with test credentials
6. **Develop** and test features

## 🧪 Testing

### Manual Testing Checklist
- [ ] User login/logout
- [ ] Equipment CRUD operations
- [ ] QR code generation
- [ ] QR code scanning
- [ ] Verification creation
- [ ] Dashboard statistics
- [ ] User management
- [ ] Lab management
- [ ] Role-based access control
- [ ] API error handling

## 🚀 Deployment Considerations

### Backend
- Use environment variables for sensitive data
- Enable HTTPS in production
- Set up database backups
- Configure logging
- Implement rate limiting
- Use process manager (PM2)

### Frontend
- Build for production: `npm run build`
- Deploy to CDN (Vercel, Netlify)
- Configure production API URL
- Enable HTTPS
- Optimize assets

### Database
- Regular backups
- Connection pooling
- Index optimization
- Query performance monitoring

## 📈 Future Enhancements

1. **Email Notifications**
   - Verification reminders
   - Equipment maintenance alerts
   - User notifications

2. **Advanced Reporting**
   - PDF export
   - Excel export
   - Custom report builder

3. **Mobile App**
   - React Native app
   - Offline QR scanning
   - Push notifications

4. **Maintenance Tracking**
   - Maintenance schedules
   - Service history
   - Warranty tracking

5. **Asset Lifecycle**
   - Depreciation tracking
   - Disposal management
   - Transfer history

6. **Integration**
   - ERP system integration
   - Barcode scanner support
   - RFID tag support

## 📞 Support

For issues or questions:
1. Check SETUP_GUIDE.md
2. Review backend/README.md
3. Check API documentation
4. Review error logs

## 📄 License

MIT License - Free to use and modify

---

**Built with ❤️ for PSG College of Technology**
