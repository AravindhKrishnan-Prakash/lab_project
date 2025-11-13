# PSG Lab Track - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "principal@psg.edu",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "user-1",
    "email": "principal@psg.edu",
    "name": "Dr. Principal",
    "role": "PRINCIPAL",
    "phone": null,
    "avatar": null,
    "departmentId": null,
    "department": null
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- `400 Bad Request` - Missing email or password
- `401 Unauthorized` - Invalid credentials

---

### Get Current User
```http
GET /api/auth/me
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "id": "user-1",
  "email": "principal@psg.edu",
  "name": "Dr. Principal",
  "role": "PRINCIPAL",
  "phone": null,
  "avatar": null,
  "departmentId": null,
  "department": null
}
```

**Error Responses:**
- `401 Unauthorized` - Invalid or missing token
- `404 Not Found` - User not found

---

## 📦 Equipment Endpoints

### List All Equipment
```http
GET /api/equipment
```

**Query Parameters:**
- `search` (optional) - Search by name, serial number, or make
- `status` (optional) - Filter by working status (WORKING, NOT_WORKING, REPAIRABLE, TO_BE_SCRAPPED)
- `labId` (optional) - Filter by lab ID
- `departmentId` (optional) - Filter by department ID

**Example:**
```http
GET /api/equipment?search=dell&status=WORKING&labId=lab-1
```

**Response (200 OK):**
```json
[
  {
    "id": "eq-1",
    "qrCode": "QR-CSE-001",
    "name": "Dell OptiPlex 7090",
    "make": "Dell",
    "serialNo": "SN-DELL-001",
    "modelNo": "OptiPlex 7090",
    "purchaseDate": "2023-01-15",
    "cost": 45000,
    "fundingSource": "College Fund",
    "stockPageNo": "P-001",
    "stockSerialNo": "SS-001",
    "block": "A",
    "hallNo": "101",
    "physicalPresence": true,
    "workingStatus": "WORKING",
    "remarks": null,
    "labId": "lab-1",
    "lab": {
      "id": "lab-1",
      "name": "Computer Networks Lab",
      "labCode": "CSE-LAB-01",
      "departmentId": "dept-1"
    },
    "facultyInChargeId": "user-3",
    "facultyInCharge": {
      "id": "user-3",
      "name": "Prof. Kumar",
      "email": "faculty.cse@psg.edu"
    },
    "createdAt": "2024-11-10T10:00:00.000Z",
    "updatedAt": "2024-11-10T10:00:00.000Z"
  }
]
```

---

### Get Equipment by ID
```http
GET /api/equipment/:id
```

**Response (200 OK):**
```json
{
  "id": "eq-1",
  "qrCode": "QR-CSE-001",
  "name": "Dell OptiPlex 7090",
  "make": "Dell",
  "serialNo": "SN-DELL-001",
  "modelNo": "OptiPlex 7090",
  "purchaseDate": "2023-01-15",
  "cost": 45000,
  "fundingSource": "College Fund",
  "stockPageNo": "P-001",
  "stockSerialNo": "SS-001",
  "block": "A",
  "hallNo": "101",
  "physicalPresence": true,
  "workingStatus": "WORKING",
  "remarks": null,
  "labId": "lab-1",
  "lab": {
    "id": "lab-1",
    "name": "Computer Networks Lab",
    "labCode": "CSE-LAB-01",
    "block": "A",
    "hallNo": "101",
    "departmentId": "dept-1"
  },
  "facultyInChargeId": "user-3",
  "facultyInCharge": {
    "id": "user-3",
    "name": "Prof. Kumar",
    "email": "faculty.cse@psg.edu",
    "phone": "9876543210"
  },
  "createdAt": "2024-11-10T10:00:00.000Z",
  "updatedAt": "2024-11-10T10:00:00.000Z"
}
```

**Error Responses:**
- `404 Not Found` - Equipment not found

---

### Get Equipment by QR Code
```http
GET /api/equipment/qr/:qrCode
```

**Example:**
```http
GET /api/equipment/qr/QR-CSE-001
```

**Response:** Same as Get Equipment by ID

---

### Create Equipment
```http
POST /api/equipment
```

**Required Role:** FACULTY, HOD, or PRINCIPAL

**Request Body:**
```json
{
  "name": "HP ProDesk 600",
  "make": "HP",
  "serialNo": "SN-HP-002",
  "modelNo": "ProDesk 600 G6",
  "purchaseDate": "2024-01-15",
  "cost": 42000,
  "fundingSource": "Government Grant",
  "stockPageNo": "P-002",
  "stockSerialNo": "SS-010",
  "block": "A",
  "hallNo": "102",
  "physicalPresence": true,
  "workingStatus": "WORKING",
  "remarks": "",
  "labId": "lab-1",
  "facultyInChargeId": "user-3"
}
```

**Response (201 Created):**
```json
{
  "id": "eq-1234567890",
  "qrCode": "QR-1234567890",
  "name": "HP ProDesk 600",
  "make": "HP",
  "serialNo": "SN-HP-002",
  "modelNo": "ProDesk 600 G6",
  "purchaseDate": "2024-01-15",
  "cost": 42000,
  "fundingSource": "Government Grant",
  "stockPageNo": "P-002",
  "stockSerialNo": "SS-010",
  "block": "A",
  "hallNo": "102",
  "physicalPresence": true,
  "workingStatus": "WORKING",
  "remarks": "",
  "labId": "lab-1",
  "facultyInChargeId": "user-3",
  "createdAt": "2024-11-10T12:00:00.000Z",
  "updatedAt": "2024-11-10T12:00:00.000Z"
}
```

**Error Responses:**
- `403 Forbidden` - Insufficient permissions
- `500 Internal Server Error` - Creation failed

---

### Update Equipment
```http
PUT /api/equipment/:id
```

**Required Role:** FACULTY, HOD, or PRINCIPAL

**Request Body:** (All fields optional)
```json
{
  "name": "HP ProDesk 600 Updated",
  "workingStatus": "REPAIRABLE",
  "remarks": "Needs RAM upgrade"
}
```

**Response (200 OK):** Updated equipment object

**Error Responses:**
- `400 Bad Request` - No valid fields to update
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Equipment not found

---

### Delete Equipment
```http
DELETE /api/equipment/:id
```

**Required Role:** HOD or PRINCIPAL

**Response (200 OK):**
```json
{
  "message": "Equipment deleted successfully"
}
```

**Error Responses:**
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Equipment not found

---

## 🏢 Lab Endpoints

### List All Labs
```http
GET /api/labs
```

**Query Parameters:**
- `departmentId` (optional) - Filter by department

**Response (200 OK):**
```json
[
  {
    "id": "lab-1",
    "name": "Computer Networks Lab",
    "labCode": "CSE-LAB-01",
    "block": "A",
    "hallNo": "101",
    "floor": "1",
    "capacity": 60,
    "departmentId": "dept-1",
    "department": {
      "id": "dept-1",
      "name": "Computer Science and Engineering",
      "code": "CSE"
    },
    "inChargeId": "user-3",
    "inCharge": {
      "id": "user-3",
      "name": "Prof. Kumar",
      "email": "faculty.cse@psg.edu"
    },
    "createdAt": "2024-11-10T10:00:00.000Z",
    "updatedAt": "2024-11-10T10:00:00.000Z"
  }
]
```

---

### Get Lab by ID
```http
GET /api/labs/:id
```

**Response (200 OK):** Lab object with full details

---

### Create Lab
```http
POST /api/labs
```

**Required Role:** HOD or PRINCIPAL

**Request Body:**
```json
{
  "name": "AI & ML Lab",
  "labCode": "CSE-LAB-04",
  "block": "B",
  "hallNo": "201",
  "floor": "2",
  "capacity": 50,
  "departmentId": "dept-1",
  "inChargeId": "user-3"
}
```

**Response (201 Created):** Created lab object

---

### Update Lab
```http
PUT /api/labs/:id
```

**Required Role:** HOD or PRINCIPAL

**Request Body:** (All fields optional)
```json
{
  "capacity": 65,
  "inChargeId": "user-4"
}
```

**Response (200 OK):** Updated lab object

---

## ✅ Verification Endpoints

### List All Verifications
```http
GET /api/verifications
```

**Query Parameters:**
- `startDate` (optional) - Filter by start date (ISO format)
- `endDate` (optional) - Filter by end date (ISO format)
- `status` (optional) - Filter by status (VERIFIED, PENDING, MISSING, DAMAGED)
- `equipmentId` (optional) - Filter by equipment ID
- `labId` (optional) - Filter by lab ID

**Example:**
```http
GET /api/verifications?startDate=2024-11-01&status=VERIFIED
```

**Response (200 OK):**
```json
[
  {
    "id": "ver-1",
    "equipmentId": "eq-1",
    "equipment": {
      "id": "eq-1",
      "name": "Dell OptiPlex 7090",
      "qrCode": "QR-CSE-001",
      "serialNo": "SN-DELL-001",
      "labId": "lab-1"
    },
    "verifiedById": "user-4",
    "verifiedBy": {
      "id": "user-4",
      "name": "Lab Assistant",
      "email": "lab.cse@psg.edu"
    },
    "status": "VERIFIED",
    "physicalPresence": true,
    "workingStatus": "WORKING",
    "remarks": null,
    "latitude": 11.0168,
    "longitude": 76.9558,
    "verifiedAt": "2024-11-01T10:30:00.000Z"
  }
]
```

---

### Create Verification
```http
POST /api/verifications
```

**Request Body:**
```json
{
  "equipmentId": "eq-1",
  "status": "VERIFIED",
  "physicalPresence": true,
  "workingStatus": "WORKING",
  "remarks": "Equipment in good condition",
  "latitude": 11.0168,
  "longitude": 76.9558
}
```

**Response (201 Created):**
```json
{
  "id": "ver-1234567890",
  "equipmentId": "eq-1",
  "verifiedById": "user-4",
  "status": "VERIFIED",
  "physicalPresence": true,
  "workingStatus": "WORKING",
  "remarks": "Equipment in good condition",
  "latitude": 11.0168,
  "longitude": 76.9558,
  "verifiedAt": "2024-11-10T12:00:00.000Z"
}
```

---

### Get Monthly Verification Status
```http
GET /api/verifications/monthly-status
```

**Query Parameters:**
- `month` (required) - Month (0-11)
- `year` (required) - Year (e.g., 2024)

**Example:**
```http
GET /api/verifications/monthly-status?month=10&year=2024
```

**Response (200 OK):**
```json
{
  "1": 5,
  "2": 8,
  "3": 12,
  "15": 20,
  "30": 15
}
```
(Day of month as key, count as value)

---

## 📊 Dashboard Endpoints

### Get Dashboard Overview
```http
GET /api/dashboard/overview
```

**Response (200 OK):**
```json
{
  "totalEquipment": 150,
  "verifiedThisMonth": 120,
  "pendingThisMonth": 30,
  "needsAttentionCount": 15,
  "verificationRate": "80%",
  "monthlyVerifications": [
    { "month": "Jun", "count": 100 },
    { "month": "Jul", "count": 110 },
    { "month": "Aug", "count": 105 },
    { "month": "Sep", "count": 115 },
    { "month": "Oct", "count": 120 },
    { "month": "Nov", "count": 125 }
  ],
  "equipmentStatus": [
    { "status": "WORKING", "count": 120, "fill": "#10b981" },
    { "status": "NOT_WORKING", "count": 10, "fill": "#ef4444" },
    { "status": "REPAIRABLE", "count": 15, "fill": "#f59e0b" },
    { "status": "TO_BE_SCRAPPED", "count": 5, "fill": "#6b7280" }
  ]
}
```

---

### Get Recent Activity
```http
GET /api/dashboard/recent-activity
```

**Response (200 OK):**
```json
[
  {
    "id": "ver-10",
    "equipmentName": "Dell OptiPlex 7090",
    "userName": "Lab Assistant",
    "status": "VERIFIED",
    "timestamp": "2024-11-10T10:30:00.000Z"
  }
]
```

---

## 👥 User Endpoints

### List All Users
```http
GET /api/users
```

**Response (200 OK):**
```json
[
  {
    "id": "user-1",
    "email": "principal@psg.edu",
    "name": "Dr. Principal",
    "role": "PRINCIPAL",
    "phone": null,
    "avatar": null,
    "departmentId": null,
    "department": null
  }
]
```

---

### Get User by ID
```http
GET /api/users/:id
```

**Response (200 OK):** User object

---

### Create User
```http
POST /api/users
```

**Required Role:** HOD or PRINCIPAL

**Request Body:**
```json
{
  "email": "newuser@psg.edu",
  "password": "password123",
  "name": "New User",
  "role": "FACULTY",
  "phone": "9876543210",
  "departmentId": "dept-1",
  "avatar": null
}
```

**Response (201 Created):** Created user object (without password)

**Error Responses:**
- `400 Bad Request` - Email already exists

---

### Update User
```http
PUT /api/users/:id
```

**Required Role:** HOD or PRINCIPAL

**Request Body:** (All fields optional)
```json
{
  "name": "Updated Name",
  "phone": "9876543211",
  "password": "newpassword123"
}
```

**Response (200 OK):** Updated user object

---

### Delete User
```http
DELETE /api/users/:id
```

**Required Role:** PRINCIPAL only

**Response (200 OK):**
```json
{
  "message": "User deleted successfully"
}
```

---

## 🏛️ Department Endpoints

### List All Departments
```http
GET /api/departments
```

**Response (200 OK):**
```json
[
  {
    "id": "dept-1",
    "name": "Computer Science and Engineering",
    "code": "CSE",
    "createdAt": "2024-11-10T10:00:00.000Z"
  }
]
```

---

## 🔒 Authorization Matrix

| Endpoint | PRINCIPAL | HOD | FACULTY | LAB_ASSISTANT |
|----------|-----------|-----|---------|---------------|
| GET /equipment | ✅ | ✅ | ✅ | ✅ |
| POST /equipment | ✅ | ✅ | ✅ | ❌ |
| PUT /equipment | ✅ | ✅ | ✅ | ❌ |
| DELETE /equipment | ✅ | ✅ | ❌ | ❌ |
| GET /labs | ✅ | ✅ | ✅ | ✅ |
| POST /labs | ✅ | ✅ | ❌ | ❌ |
| PUT /labs | ✅ | ✅ | ❌ | ❌ |
| POST /verifications | ✅ | ✅ | ✅ | ✅ |
| GET /users | ✅ | ✅ | ✅ | ✅ |
| POST /users | ✅ | ✅ | ❌ | ❌ |
| PUT /users | ✅ | ✅ | ❌ | ❌ |
| DELETE /users | ✅ | ❌ | ❌ | ❌ |

---

## 📝 Error Responses

### Standard Error Format
```json
{
  "error": "Error message description"
}
```

### HTTP Status Codes
- `200 OK` - Success
- `201 Created` - Resource created
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## 🧪 Testing with cURL

### Login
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

### Create Equipment
```bash
curl -X POST http://localhost:5000/api/equipment \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Equipment",
    "make": "Test Make",
    "serialNo": "TEST-001",
    "purchaseDate": "2024-01-01",
    "cost": 10000,
    "fundingSource": "Test Fund",
    "stockPageNo": "P-001",
    "stockSerialNo": "SS-001",
    "block": "A",
    "hallNo": "101",
    "physicalPresence": true,
    "workingStatus": "WORKING",
    "labId": "lab-1",
    "facultyInChargeId": "user-3"
  }'
```

---

## 📚 Additional Resources

- [Backend README](README.md)
- [Setup Guide](../SETUP_GUIDE.md)
- [Quick Start](../QUICK_START.md)
- [Project Summary](../PROJECT_SUMMARY.md)
