# African Vineyard Spa Booking System

A professional web-based spa treatment booking system for African Vineyard, featuring customer bookings, admin management, and therapist scheduling.

## Features

### Customer Features
- **Browse Spa Treatments**: View detailed treatment descriptions, durations, and prices
- **View Spa Gallery**: Beautiful gallery of spa facility photos (admin-managed)
- **Book Treatments**: Easy-to-use booking form with available time slot selection
- **Automatic Slot Validation**: 
  - 1-hour slot intervals (08:00-20:00, Sundays 08:00-13:00)
  - Prevents double-booking
  - One booking at a time (two people only if booked together), with a 15-minute buffer between bookings

### Admin Features
- **Manage Treatments**: Add, edit, and delete spa treatments with details
- **Manage Therapists**: Add therapist staff with commission rates
- **Block Time Slots**: Block unavailable times (maintenance, training, etc.)
- **View All Bookings**: See all bookings by date with customer information
- **Spa Photo Management**: Upload and manage spa facility photos for public display

### Therapist Features
- **View Schedule**: See daily/monthly schedule of assigned treatments
- **Track Earnings**: View monthly commission earnings before tax
  - Total earnings
  - Paid earnings
  - Pending earnings
- **Customer Info**: View customer details for each booked treatment

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Authentication**: JWT (JSON Web Tokens)
- **File Uploads**: Multer for image handling

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn

### Setup Steps

1. **Clone/Extract the project**
   ```bash
   cd /path/to/AV\ Spa\ Booking
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and update:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/av-spa-booking
   JWT_SECRET=your-secure-secret-key-here
   NODE_ENV=development
   UPLOAD_DIR=./uploads
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   # macOS with Homebrew
   brew services start mongodb-community
   
   # Or use MongoDB Atlas (cloud) - update MONGODB_URI
   ```

5. **Start the server**
   ```bash
   npm start
   ```
   
   The application will be available at: `http://localhost:5000`

## Usage

### First Time Setup

1. **Set the admin password**
   - Set the `ADMIN_PASSWORD` environment variable (Render: service → Environment; locally: `.env`)
   - To reset it, change the value and redeploy

   **Shared bookings:** create a free Postgres database (e.g. at neon.tech) and set its connection
   string as `DATABASE_URL`. Without it, each browser only sees its own bookings. Treatments added in
   Admin are still saved per browser.

   **Booking emails:** needs shared bookings. Set `BREVO_API_KEY` (from a free brevo.com account) and
   `EMAIL_FROM` (a sender verified in Brevo), then add recipients under Admin → Booking Notifications.
   Clients also get a confirmation at the email address(es) on the booking (limited to 3 per address
   and 40 in total per hour).

2. **Admin Dashboard**
   - Open Admin and sign in with username `Admin` and that password
   - Add treatments to the system
   - Upload spa photos
   - Set up therapist staff with commission rates

3. **Add Treatments**
   - Admin → Treatments tab
   - Click "Add New Treatment"
   - Fill in details:
     - Treatment name
     - Description
     - Duration (in minutes, typically 60)
     - Price (in Rand)
     - Details/inclusions (comma-separated)

4. **Upload Spa Photos**
   - Admin → Spa Photos tab
   - Upload high-quality spa facility images
   - Photos appear on home page gallery
   - Can be hidden or deleted as needed

5. **Add Therapist Staff**
   - Admin → Manage Therapists
   - Click "Add Therapist"
   - Set commission rate (% of treatment price)
   - Therapists will receive login credentials

6. **Block Time Slots**
   - Admin → Block Time Slots
   - Select date, time range, and reason
   - Useful for maintenance, training, closures

### Customer Booking Flow

1. Navigate to "Book Treatment"
2. Select treatment type
3. Choose date and available time slot
4. Enter name, email, phone
5. Add optional special requests
6. Confirm booking
7. Receive confirmation email

### Therapist View

**Schedule Tab**
- Shows all assigned bookings
- Filter by date
- View customer details

**Earnings Tab**
- Select month to view earnings
- Shows:
  - Total earnings (before tax)
  - Paid earnings
  - Pending earnings
- Commission calculated as percentage of treatment price

## Database Models

### User
- name, email, password
- role (admin, therapist, customer)
- phone, commissionRate

### Treatment
- name, description
- duration (minutes)
- price (Rand)
- details (array of features)

### Booking
- customerName, customerEmail, customerPhone
- treatmentId, therapistId
- date, startTime, endTime
- status (confirmed, completed, cancelled)
- notes

### SpaPhoto
- filename, filepath
- uploadedBy, displayOrder
- isActive (visibility toggle)

### BlockedSlot
- date, startTime, endTime
- reason, createdBy

### Commission
- therapistId, bookingId
- amount, percentage
- date, status (pending, paid)

## Booking Algorithm

The system ensures:
- No overlapping bookings
- 1-hour time slots
- One booking at a time, with a 15-minute buffer between bookings; no gap between treatments in the same booking
- Same customer can book back-to-back without gap
- Sunday closing at 13:00
- Weekday closing at 20:00
- Opening at 08:00 daily

## Troubleshooting

### MongoDB Connection Error
```
"MongoDB connection error"
```
Solution: Ensure MongoDB is running and MONGODB_URI in .env is correct

### Cannot upload photos
- Check `uploads/spa-photos/` directory exists
- Verify image file is JPEG, PNG, or GIF
- Check file size (should be reasonable for web)

### Bookings not showing
- Ensure treatment duration is set correctly
- Check date format (YYYY-MM-DD)
- Verify no blocked slots overlap

### Commission calculations
- Commission = Treatment Price × (Commission Rate ÷ 100)
- Example: R 1000 treatment at 15% = R 150 commission

## Security Notes

- Change JWT_SECRET to a strong random string in production
- Use HTTPS in production
- Regularly update dependencies: `npm audit`
- Use environment variables for sensitive data
- Implement rate limiting on login endpoints
- Add CORS restrictions for production domain

## Deployment

### Local Testing
```bash
npm start
# Access at http://localhost:5000
```

### Production Deployment (Example: Heroku)

1. **Prepare for production**
   ```bash
   # Update .env for production
   NODE_ENV=production
   MONGODB_URI=your-atlas-uri
   JWT_SECRET=production-secret-key
   ```

2. **Deploy**
   ```bash
   git push heroku main
   ```

3. **Monitor**
   - Check logs: `heroku logs --tail`
   - Verify uptime and performance

## Support & Maintenance

### Regular Tasks
- Monitor booking volume
- Backup MongoDB regularly
- Review commission payments monthly
- Update therapist information as needed
- Rotate JWT_SECRET periodically

### Upcoming Enhancements
- Email notifications for bookings
- SMS reminders for therapists
- Payment integration
- Automated commission payout
- Advanced reporting and analytics
- Multi-language support

## Contact

For issues or feature requests, contact Derek at:
- Email: derek@example.com
- Phone: +27 60 503 8449

---

**Last Updated**: December 2026
**Version**: 1.0.0
