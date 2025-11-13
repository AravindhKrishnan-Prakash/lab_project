# PSG Lab Track Backend

Complete backend API for PSG Lab Track - Laboratory Equipment Management System

## Features

- ✅ JWT Authentication & Authorization
- ✅ Role-based Access Control (Principal, HOD, Faculty, Lab Assistant)
- ✅ Equipment Management with QR Code generation
- ✅ Lab Management
- ✅ Verification System with GPS tracking
- ✅ Dashboard Analytics
- ✅ User Management
- ✅ Department Management
- ✅ PostgreSQL Database with proper indexing

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **CORS**: cors

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update `.env` with your database credentials:
```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=psg_lab_track
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:5173
```

4. Create the database:
```bash
# Using psql
psql -U postgres
CREATE DATABASE psg_lab_track;
\q
```

5. Run migrations to create tables:
```bash
npm run migrate
```

6. Seed the database with sample data:
```bash
npm run seed
```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with email and password
- `GET /api/auth/me` - Get current user (requires auth)

### Equipment
- `GET /api/equipment` - Get all equipment (with filters)
- `GET /api/equipment/:id` - Get equipment by ID
- `GET /api/equipment/qr/:qrCode` - Get equipment by QR code
- `POST /api/equipment` - Create new equipment (Faculty+)
- `PUT /api/equipment/:id` - Update equipment (Faculty+)
- `DELETE /api/equipment/:id` - Delete equipment (HOD+)

### Labs
- `GET /api/labs` - Get all labs
- `GET /api/labs/:id` - Get lab by ID
- `POST /api/labs` - Create new lab (HOD+)
- `PUT /api/labs/:id` - Update lab (HOD+)

### Verifications
- `GET /api/verifications` - Get all verifications (with filters)
- `POST /api/verifications` - Create verification
- `GET /api/verifications/monthly-status` - Get monthly verification stats

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard statistics
- `GET /api/dashboard/recent-activity` - Get recent verification activity

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user (HOD+)
- `PUT /api/users/:id` - Update user (HOD+)
- `DELETE /api/users/:id` - Delete user (Principal only)

### Departments
- `GET /api/departments` - Get all departments

## Default Test Credentials

After seeding, you can login with:

| Email | Password | Role |
|-------|----------|------|
| principal@psg.edu | password123 | PRINCIPAL |
| hod.cse@psg.edu | password123 | HOD |
| faculty.cse@psg.edu | password123 | FACULTY |
| lab.cse@psg.edu | password123 | LAB_ASSISTANT |

## Database Schema

### Tables
- `departments` - Academic departments
- `users` - System users with roles
- `labs` - Laboratory information
- `equipment` - Equipment inventory
- `verifications` - Equipment verification records

### Relationships
- Users belong to Departments
- Labs belong to Departments and have an in-charge User
- Equipment belongs to Labs and has a faculty in-charge
- Verifications link Equipment and Users

## Role-Based Permissions

### PRINCIPAL
- Full access to all features
- Can manage users, labs, equipment
- Can view all reports

### HOD (Head of Department)
- Manage users in their department
- Manage labs and equipment in their department
- View department reports

### FACULTY
- Manage equipment in their labs
- Create and update equipment
- Verify equipment

### LAB_ASSISTANT
- Verify equipment
- View equipment and labs
- Limited editing capabilities

## Error Handling

The API uses standard HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based authorization
- SQL injection prevention with parameterized queries
- CORS configuration
- Environment variable protection

## Development

### Project Structure
```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── db/             # Migrations and seeds
│   ├── middleware/     # Auth and error handling
│   ├── routes/         # API routes
│   ├── types/          # TypeScript types
│   └── server.ts       # Main server file
├── .env.example
├── package.json
└── tsconfig.json
```

### Adding New Features

1. Create controller in `src/controllers/`
2. Define routes in `src/routes/`
3. Add middleware if needed
4. Update types in `src/types/`
5. Test the endpoints

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists

### Port Already in Use
- Change PORT in `.env`
- Kill process using the port: `lsof -ti:5000 | xargs kill`

### Migration Errors
- Drop and recreate database
- Run migrations again

## License

MIT
