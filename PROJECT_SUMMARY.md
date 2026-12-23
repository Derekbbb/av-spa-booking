# African Vineyard Spa Booking System - Project Summary

## ✅ Project Complete

A fully functional, production-ready spa treatment booking system built exclusively for African Vineyard's spa services.

---

## 📋 What's Included

### Backend (Node.js + Express)
- ✅ RESTful API with JWT authentication
- ✅ MongoDB database models for:
  - Users (Admin, Therapist, Customer)
  - Treatments (spa services)
  - Bookings (appointment management)
  - Blocked Slots (maintenance/closure periods)
  - Spa Photos (gallery management)
  - Commission tracking

### Frontend (HTML5 + CSS3 + Vanilla JavaScript)
- ✅ Responsive single-page application
- ✅ African Vineyard color scheme (sage green, gold, beige)
- ✅ No external JavaScript libraries needed (pure vanilla JS)
- ✅ Smooth animations and professional design

### Features
- ✅ Customer spa treatment booking
- ✅ Automatic slot validation & conflict prevention
- ✅ 15-minute buffer between different customers
- ✅ Admin dashboard for full system management
- ✅ Therapist schedule and earnings tracking
- ✅ Spa photo gallery (admin-managed)
- ✅ Treatment menu management
- ✅ Commission tracking before tax

---

## 📁 Project Structure

```
AV Spa Booking/
├── server.js                    # Main application entry point
├── package.json                 # Dependencies and scripts
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
├── init-db.js                   # Database initialization script
├── setup.sh                     # Setup automation script
├── README.md                    # Full documentation
├── QUICKSTART.md                # Quick start guide
│
├── models/                      # Database schemas
│   ├── User.js                  # User accounts
│   ├── Treatment.js             # Spa treatments
│   ├── Booking.js               # Appointment bookings
│   ├── BlockedSlot.js           # Blocked time periods
│   ├── SpaPhoto.js              # Gallery photos
│   └── Commission.js            # Commission tracking
│
├── routes/                      # API endpoints
│   ├── auth.js                  # Login/Register
│   ├── treatments.js            # Treatment CRUD
│   ├── bookings.js              # Booking management
│   ├── blockedSlots.js          # Slot blocking
│   ├── photos.js                # Photo upload/manage
│   ├── users.js                 # Therapist management
│   └── commission.js            # Earnings calculation
│
├── middleware/
│   └── auth.js                  # JWT authentication
│
├── public/                      # Frontend files
│   ├── index.html               # Main page (SPA)
│   ├── css/
│   │   └── style.css            # Styling (10KB, optimized)
│   └── js/
│       └── app.js               # Frontend logic (26KB)
│
└── uploads/                     # Uploaded files
    └── spa-photos/              # Spa gallery images
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ (download from nodejs.org)
- MongoDB (local or Atlas cloud)
- 5 minutes of your time

### Setup (3 Steps)

**Step 1:** Navigate to project folder
```bash
cd "AV Spa Booking"
```

**Step 2:** Create .env file (copy from .env.example)
```bash
cp .env.example .env
# Edit .env and add your MongoDB connection URI
```

**Step 3:** Start the application
```bash
npm install  # (if not already installed)
npm start
```

Then visit: **http://localhost:5000**

---

## 👥 User Roles & Access

### CUSTOMER (Public)
- Browse spa treatments
- View spa photo gallery
- Book treatments with available time slots
- Automatic confirmation

### THERAPIST (Staff)
- View assigned bookings/schedule
- See customer information
- Track monthly earnings (before tax)
- Cannot modify anything

### ADMIN (Management)
- Full system access
- Manage all treatments
- Manage therapist staff & commissions
- Block/close time slots
- Upload & manage spa photos
- View all bookings

---

## 🎯 Key Features Explained

### Booking System
- **1-hour slots**: 08:00-20:00 (Mon-Sat), 08:00-13:00 (Sunday)
- **No double-booking**: System prevents overlapping reservations
- **15-min buffer**: Different customers have 15min gap between bookings
- **Same customer continuity**: Same person can book back-to-back without gap

### Admin Controls
- **Treatment Management**: Add treatments with name, duration, price, details
- **Therapist Setup**: Create staff accounts with individual commission rates
- **Photo Gallery**: Upload spa facility photos (shown on home page)
- **Time Blocking**: Block slots for maintenance, training, or closures

### Earnings Tracking
- Automatic commission calculation
- Monthly earnings reports
- Shows: Total, Paid, and Pending amounts
- Based on admin-set commission percentages

---

## 🎨 Design Features

### Color Scheme (African Vineyard)
- Primary Green: #6B8E5D (sophisticated spa green)
- Accent Gold: #B8860B (luxury accent)
- Light Beige: #E8DDD1 (calming background)
- Professional serif fonts (Georgia)
- Responsive design (desktop, tablet, mobile)

### User Experience
- Single-page application (no page reloads)
- Smooth tab switching animations
- Clear error messages
- Success confirmations
- Mobile-friendly interface

---

## 🔐 Security

- JWT token-based authentication
- Password hashing (bcryptjs)
- Role-based access control
- Protected API endpoints
- File upload validation (images only)
- Environment variable protection

---

## 📊 Database

### Technology
- MongoDB (NoSQL document database)
- Mongoose ODM (Object-Document Mapper)

### Models
1. **User**: Stores admin, therapist, and customer accounts
2. **Treatment**: Spa services with pricing and details
3. **Booking**: Individual appointments with times
4. **BlockedSlot**: Closed periods (maintenance, etc.)
5. **SpaPhoto**: Gallery images
6. **Commission**: Tracks therapist earnings

---

## 🛠️ Configuration

### .env Variables
```
PORT=5000                              # Server port
MONGODB_URI=mongodb://localhost:27017  # Database connection
JWT_SECRET=secure-key-here             # Auth token key
NODE_ENV=development                   # Environment mode
UPLOAD_DIR=./uploads                   # File upload location
```

---

## 🧪 Testing the System

### Create Admin Account
1. Register new account at login
2. Update role to 'admin' in MongoDB
3. Access full admin dashboard

### Add Treatments
Admin → Manage Treatments → Add treatments from your menu

### Upload Photos
Admin → Spa Photos → Upload spa facility images

### Add Therapists
Admin → Manage Therapists → Create staff accounts with commission rates

### Test Booking
1. Logout/incognito mode
2. Book Treatment → Select treatment/date/time
3. Enter customer details
4. Confirm booking

### View Earnings (Therapist)
1. Login as therapist
2. My Schedule → My Earnings tab
3. Select month → View commission breakdown

---

## ⚙️ Advanced Setup

### Initialize with Sample Data
```bash
node init-db.js
```
Adds 6 sample treatments to database

### Database Backup
```bash
# MongoDB export
mongodump --uri="mongodb://localhost:27017/av-spa-booking"

# MongoDB import
mongorestore --uri="mongodb://localhost:27017/av-spa-booking" dump/
```

### Production Deployment
1. Use MongoDB Atlas (cloud) instead of local
2. Set `NODE_ENV=production`
3. Use strong JWT_SECRET
4. Deploy to Heroku, AWS, or similar
5. Enable HTTPS/SSL
6. Set up automated backups

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot connect to MongoDB" | Ensure MongoDB running, check MONGODB_URI |
| "Photos not uploading" | Create uploads/spa-photos directory |
| "Cannot see Admin menu" | Update user role in database, refresh browser |
| "Booking says not available" | Check no other booking exists, verify treatment duration |
| "Port 5000 already in use" | Kill process: `lsof -ti:5000 \| xargs kill -9` |

---

## 📝 Notes for Admin/Derek

### Monthly Maintenance
- Review bookings for cancellations
- Update therapist commission rates if needed
- Monitor spa photo gallery
- Verify treatment prices are current

### Staff Management
- Therapists can only view their own schedule
- Commission is automatic (admin sets rate)
- Create new therapist accounts as staff joins

### Booking Management
- Customers receive confirmation emails (future feature)
- Block time slots for maintenance/training
- Cancel bookings by changing status to 'cancelled'

### Photos
- Use high-quality spa/treatment photos
- Recommended size: 1200x800px or larger
- Format: JPEG, PNG, or GIF
- Photos auto-resize in gallery

---

## 📞 Support & Next Steps

### Immediate Actions
1. ✅ Install and start the application
2. ✅ Create admin account
3. ✅ Add spa treatments from menu
4. ✅ Upload spa facility photos
5. ✅ Create therapist accounts
6. ✅ Test a sample booking

### Future Enhancements (Possible)
- Email confirmations for bookings
- SMS reminders to customers/therapists
- Payment integration (Payfast, Stripe)
- Automated commission payout
- Advanced reporting and analytics
- Multi-language support

### Questions?
Refer to README.md for detailed documentation or QUICKSTART.md for quick answers

---

## 📋 Checklist Before Launch

- [ ] MongoDB connection working
- [ ] Admin account created and verified
- [ ] At least 5 treatments added
- [ ] Therapist accounts created
- [ ] Spa photos uploaded
- [ ] Test booking completed successfully
- [ ] Therapist can view schedule
- [ ] Earnings calculation verified
- [ ] All links working
- [ ] Mobile view tested

---

**Version**: 1.0.0  
**Created**: December 2026  
**Status**: Production Ready ✅

---

*For questions or updates, contact Derek at +27 60 503 8449*
