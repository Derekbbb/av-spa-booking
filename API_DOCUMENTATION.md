# API Documentation - African Vineyard Spa Booking

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 🔐 Authentication Routes

### Register
**POST** `/auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "customer"
}
```

**Response**: `{ token, user }`

### Login
**POST** `/auth/login`

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**: `{ token, user }`

### Get Current User
**GET** `/auth/me` (Protected)

**Response**: `{ id, name, email, role, commissionRate }`

---

## 🧘 Treatments Routes

### Get All Treatments
**GET** `/treatments`

**Response**: Array of treatments

### Get Treatment by ID
**GET** `/treatments/:id`

**Response**: Single treatment object

### Create Treatment
**POST** `/treatments` (Admin Only)

```json
{
  "name": "Swedish Massage",
  "description": "Full body massage",
  "duration": 60,
  "price": 450,
  "details": ["Aromatherapy", "Hot stone"]
}
```

### Update Treatment
**PUT** `/treatments/:id` (Admin Only)

Same JSON as create

### Delete Treatment
**DELETE** `/treatments/:id` (Admin Only)

---

## 📅 Bookings Routes

### Get Bookings
**GET** `/bookings`

Query parameters:
- `date`: Optional date filter (YYYY-MM-DD)
- `role`: Optional ('therapist' to filter)
- `userId`: Required if role='therapist'

**Response**: Array of bookings

### Get Available Slots
**GET** `/bookings/available-slots/:date/:treatmentId`

**Response**: Array of time slots `[{ startTime, endTime }]`

### Create Booking
**POST** `/bookings`

```json
{
  "customerName": "Jane Smith",
  "customerEmail": "jane@example.com",
  "customerPhone": "0123456789",
  "treatmentId": "60d5ec49c1234567890abc12",
  "date": "2026-01-15",
  "startTime": "10:00",
  "therapistId": "optional-therapist-id",
  "notes": "Sensitive skin"
}
```

**Response**: Created booking object

### Update Booking
**PUT** `/bookings/:id` (Protected)

```json
{
  "status": "completed",
  "notes": "Updated notes"
}
```

### Cancel Booking
**DELETE** `/bookings/:id` (Protected)

---

## 🚫 Blocked Slots Routes

### Get Blocked Slots
**GET** `/blocked-slots`

Query parameters:
- `date`: Optional date filter

**Response**: Array of blocked slots

### Create Blocked Slot
**POST** `/blocked-slots` (Admin Only)

```json
{
  "date": "2026-01-20",
  "startTime": "14:00",
  "endTime": "15:30",
  "reason": "Staff training"
}
```

### Delete Blocked Slot
**DELETE** `/blocked-slots/:id` (Admin Only)

---

## 👥 Users Routes

### Get All Users
**GET** `/users` (Admin Only)

**Response**: Array of users

### Create User (Therapist)
**POST** `/users` (Admin Only)

```json
{
  "name": "Therapist Name",
  "email": "therapist@example.com",
  "password": "password123",
  "role": "therapist",
  "commissionRate": 15
}
```

### Update User
**PUT** `/users/:id` (Admin Only)

```json
{
  "name": "Updated Name",
  "email": "new@example.com",
  "role": "therapist",
  "commissionRate": 20
}
```

### Delete User
**DELETE** `/users/:id` (Admin Only)

---

## 📸 Photos Routes

### Get All Active Photos
**GET** `/photos`

**Response**: Array of photo objects with filepaths

### Upload Photo
**POST** `/photos` (Admin Only)

Multipart form-data:
- `photo`: Image file (JPEG, PNG, GIF)

**Response**: Created photo object

### Update Photo Visibility
**PUT** `/photos/:id` (Admin Only)

```json
{
  "displayOrder": 1,
  "isActive": true
}
```

### Delete Photo
**DELETE** `/photos/:id` (Admin Only)

---

## 💰 Commission Routes

### Get Monthly Earnings
**GET** `/commission/monthly/:therapistId/:year/:month` (Protected)

**Response**:
```json
{
  "year": 2026,
  "month": 1,
  "totalEarnings": 2250,
  "commissions": [ /* array */ ]
}
```

### Get Therapist Earnings
**GET** `/commission/therapist/:therapistId` (Protected)

**Response**:
```json
{
  "totalEarnings": 5000,
  "paidEarnings": 3000,
  "pendingEarnings": 2000,
  "commissions": [ /* array */ ]
}
```

---

## 🔄 Booking Algorithm

The system automatically:

1. **Validates time slots** are within operating hours
2. **Prevents double-booking** at same time
3. **Enforces 15-min buffer** between different customers
4. **Allows back-to-back** bookings for same customer
5. **Checks blocked slots** for maintenance periods

### Operating Hours
- **Monday-Saturday**: 08:00 - 20:00
- **Sunday**: 08:00 - 13:00
- **Slots**: 1 hour intervals

---

## 📋 Data Models

### User
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'admin' | 'therapist' | 'customer',
  phone: String,
  commissionRate: Number (0-100),
  createdAt: Date
}
```

### Treatment
```
{
  _id: ObjectId,
  name: String,
  description: String,
  duration: Number (minutes),
  price: Number,
  details: [String],
  createdAt: Date
}
```

### Booking
```
{
  _id: ObjectId,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  treatmentId: ObjectId,
  therapistId: ObjectId,
  date: Date,
  startTime: String (HH:MM),
  endTime: String (HH:MM),
  status: 'confirmed' | 'completed' | 'cancelled',
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### BlockedSlot
```
{
  _id: ObjectId,
  date: Date,
  startTime: String,
  endTime: String,
  reason: String,
  createdBy: ObjectId,
  createdAt: Date
}
```

### SpaPhoto
```
{
  _id: ObjectId,
  filename: String,
  originalName: String,
  filepath: String,
  uploadedBy: ObjectId,
  displayOrder: Number,
  isActive: Boolean,
  createdAt: Date
}
```

### Commission
```
{
  _id: ObjectId,
  therapistId: ObjectId,
  bookingId: ObjectId,
  amount: Number,
  percentage: Number,
  date: Date,
  status: 'pending' | 'paid',
  createdAt: Date
}
```

---

## 🔄 Example Workflow

### 1. Customer Registration & Booking
```
POST /auth/register (customer account)
  ↓
GET /treatments (view treatments)
  ↓
GET /bookings/available-slots/:date/:treatmentId (check availability)
  ↓
POST /bookings (create booking)
```

### 2. Admin Setup
```
POST /auth/register → update role to 'admin'
  ↓
POST /treatments (add treatments)
  ↓
POST /users (add therapist)
  ↓
POST /photos (upload photos)
  ↓
POST /blocked-slots (block time if needed)
```

### 3. Therapist View Schedule & Earnings
```
POST /auth/login (therapist account)
  ↓
GET /bookings?role=therapist&userId=:id (view schedule)
  ↓
GET /commission/monthly/:id/:year/:month (view earnings)
```

---

## ⚠️ Error Responses

All errors return JSON with status codes:

```json
{
  "message": "Error description"
}
```

### Common Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Server Error

---

## 🧪 Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Treatments
```bash
curl http://localhost:5000/api/treatments
```

### Create Booking
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "1234567890",
    "treatmentId": "60d5ec49c1234567890abc12",
    "date": "2026-01-15",
    "startTime": "10:00"
  }'
```

### Upload Photo (requires token)
```bash
curl -X POST http://localhost:5000/api/photos \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "photo=@/path/to/photo.jpg"
```

---

## 🔐 JWT Token Format

The token contains:
```json
{
  "id": "60d5ec49c1234567890abc12",
  "role": "admin|therapist|customer",
  "iat": 1234567890,
  "exp": 1234654290
}
```

Expires in: 7 days

---

## 📊 Commission Calculation

```
Commission = Treatment Price × (Commission Rate ÷ 100)

Example:
- Treatment: Swedish Massage (R 450)
- Commission Rate: 15%
- Commission = 450 × (15 ÷ 100) = R 67.50
```

---

**API Version**: 1.0.0  
**Last Updated**: December 2026
