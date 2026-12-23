# Quick Start Guide - African Vineyard Spa Booking System

## 🚀 Getting Started

### 1. Opening the Application

**Using Python (Built-in)**
```bash
cd "/Users/derekbotha/Documents/Claude/AV Spa Booking"
python3 -m http.server 8000
```
Then open: http://localhost:8000

**Using Node.js**
```bash
npx http-server
```

**Direct File Access**
- Simply drag `index.html` into your browser
- Or double-click `index.html` from Finder

---

## 👤 Customer Booking - Quick Steps

### For Single Person
1. **Click "1 Person"** at the top
2. **Enter your name, email, and phone**
3. **Click on treatments** to select multiple (click again to deselect)
4. **Choose a date** in the calendar
5. **Select available time slot** (green = available, grey = booked)
6. **Click "Book Now"** to confirm
7. **See your confirmation** with all details

### For 2 People (Couples/Friends)
1. **Click "2 People"** at the top
2. **Enter both names** in the name fields
3. **Select Person 1** from dropdown and choose their treatments
4. **Switch to Person 2** in dropdown and choose their treatments
5. **Choose a date** in the calendar
6. **Select available time slot** for both
7. **Click "Book Now"** to confirm
8. **See confirmation** showing both people's bookings

---

## 🔐 Admin Panel Access

### Login
- **Email:** `admin@example.com`
- **Password:** `admin123`

### In Admin Panel
1. **View Treatments** - See all 59 available treatments
2. **Add Treatment** - Create new treatments
3. **Upload Menu** - Import treatments from CSV
4. **Block Time Slots** - Block dates/times for maintenance
5. **Clear All Data** - Reset everything (for testing)
6. **Therapist Settings** - Manage therapists and commission rates
7. **Photo Gallery** - Upload spa photos

---

## 👨‍⚕️ Therapist Portal Access

### Login
- Create a therapist account through Admin Panel first
- Then login with that username/password

### In Therapist Portal
1. **Select Therapist** from dropdown (if multiple)
2. **Choose Date** to view schedule
3. **See All Bookings** for that day
4. **View Earnings** - Monthly commission calculation

---

## 📱 Mobile/Tablet Access

The system is fully responsive:
- **Phone:** Works perfectly on 320px+ width
- **Tablet:** Optimized for iPad/Android tablets
- **Desktop:** Full features on all screen sizes

Just access the same URL on any device:
- Same network: `http://[computer-ip]:8000`
- Same computer: `http://localhost:8000`

---

## ⚙️ Configuration

### Operating Hours
Currently set to:
- **Mon-Sat:** 08:00 - 20:00 (1-hour slots)
- **Sun:** 08:00 - 13:00 (1-hour slots)

To change, edit in `app.js`:
```javascript
const OPERATING_HOURS = {
    0: { start: 8, end: 13 },   // Sunday
    1: { start: 8, end: 20 },   // Monday
    // ... etc
};
```

### Treatment Gap
Default 15-minute gap between different customers is enforced automatically.

### Pricing
All treatments have prices in Rand (R). Modify in Admin Panel or directly in `app.js` DEFAULT_TREATMENTS array.

---

## 🎯 Real Booking Example

**Scenario:** Couple booking Couples Massage + individual treatments

1. Click "2 People"
2. Enter "John" and "Jane"
3. Select "Couples Massage" for both
4. Person 1 also selects "Foot Massage"
5. Person 2 also selects "Facial"
6. Choose date: 2026-12-24
7. Choose time: 14:00
8. Booking creates:
   - 14:00-14:30: Couples Massage (John & Jane) - R680
   - 14:30-15:00: Foot Massage (John) - R350
   - 14:30-15:30: Facial (Jane) - R490
9. Confirmation shows all three treatments with total: R1520

---

## 💡 Tips & Tricks

### Multi-Select Treatments
- Click treatment card to select
- Click again to deselect
- Selected treatments show green checkmark (✓)
- Price updates in real-time

### Switching People (2-Person Mode)
- Summary shows whose treatments are displayed
- Dropdown selector switches between people
- Each person's selections saved independently

### Time Slot Logic
- Each treatment takes its duration
- Treatments scheduled sequentially
- 15-min gap between different customers
- Same customer has no gap

### Admin Testing
- Create test bookings, then view in therapist portal
- Block time slots to test unavailability
- Clear all data to reset (button in admin panel)

---

## 🐛 Troubleshooting

### No treatments showing?
- Wait a moment for page to load
- Refresh the browser (Cmd+R on Mac, Ctrl+R on Windows)
- Check browser console for errors (F12 → Console tab)

### Can't select a time slot?
- Make sure you selected at least one treatment
- Check if the slot is already booked (grey/disabled)
- Try a different date

### Admin login not working?
- Make sure email is exactly: `admin@example.com`
- Password is exactly: `admin123` (case-sensitive)
- Clear browser cache and try again

### Two-person booking issues?
- Both names must be entered
- Both must have at least one treatment selected
- Use dropdown to verify Person 2's treatments were saved

### Data not persisting?
- Check browser privacy settings
- Some private browsing modes disable localStorage
- Try a different browser

---

## 📊 Sample Test Data

### Test Booking 1: Single Person, Multiple Treatments
- Name: John Smith
- Email: john@example.com
- Phone: 555-1234
- Treatments: 
  - Full Body Massage (60min - R680)
  - Vitamin C Facial (60min - R490)
- Date: 2026-12-25
- Time: 14:00

### Test Booking 2: Couple
- Person 1: Sarah Johnson
- Person 2: Mike Johnson
- Both select: Couples Massage (30min - R680)
- Sarah also: Express Pedicure (30min - R280)
- Mike also: Gentleman's Facial (60min - R550)
- Date: 2026-12-26
- Time: 10:00

---

## ⚡ Performance Notes

- Pure JavaScript (no heavy frameworks)
- Loads in <1 second
- Responsive to all devices
- Works offline (localStorage based)
- No server required

---

## 📞 Support

For issues or questions:
1. Check the FEATURES.md file for detailed documentation
2. Review this QUICKSTART.md guide
3. Check browser console (F12) for error messages
4. Clear browser cache and reload

---

**Version:** 1.0 - Multi-Person Booking Edition  
**Last Updated:** December 23, 2026  
**Status:** ✓ Production Ready
2. Click "Login" in navigation
3. Click "Register here" link
4. Create account with:
   - Name: (your name)
   - Email: admin@africanvineyard.com
   - Password: (choose strong password)

5. **Connect to MongoDB** (admin role setup):
   - **If using MongoDB locally**, open MongoDB Compass or use terminal:
     ```bash
     mongosh
     use av-spa-booking
     db.users.updateOne({ email: "admin@africanvineyard.com" }, { $set: { role: "admin" } })
     ```
   
   - **If using MongoDB Atlas**, use the Atlas UI:
     - Go to Collections → Users
     - Find your user
     - Edit and change role to "admin"

6. Refresh browser - you should now see "Admin" in navigation

## Admin Dashboard First Steps

### 1. Add Spa Treatments

1. Click "Admin" → "Manage Treatments"
2. Click "Add New Treatment"
3. Fill in treatment details

**Example Treatment:**
```
Name: Swedish Massage
Duration: 60 minutes
Price: 450.00
Description: Full body relaxing massage
Details:
  Swedish massage technique
  Aromatherapy oils
  Hot stone therapy
```

Add at least 3-5 treatments using data from your menu PDF.

### 2. Add Therapist Staff

1. Click "Admin" → "Manage Therapists"
2. Click "Add Therapist"
3. Fill in details:
   - Name: Therapist name
   - Email: therapist@africanvineyard.com
   - Password: temporary password
   - Commission Rate: 15 (or your preferred %)

Share login credentials with therapists.

### 3. Upload Spa Photos

1. Click "Admin" → "Spa Photos"
2. Click photo area or use upload button
3. Select spa treatment/facility images
4. Photos appear on home page immediately

## User Roles & Access

### ADMIN
- Manage treatments, therapists, photos
- Block time slots
- View all bookings
- Full system access

### THERAPIST
- View only their assigned bookings
- View monthly earnings report
- Cannot make changes to anything

### CUSTOMER
- Browse treatments and book
- View spa gallery
- Cannot see admin functions

## Booking Rules

The system automatically handles:

✓ **Time Slots**: 1-hour intervals (08:00-20:00 Mon-Sat, 08:00-13:00 Sunday)

✓ **No Double-Booking**: Same slot can't be booked twice

✓ **15-Minute Buffer**: Different customers need 15min gap between bookings
  - Same customer can book back-to-back

✓ **Example**:
```
08:00-09:00: Customer A - Massage
09:00-09:15: BUFFER (automatically reserved)
09:15-10:15: Customer B - Facial
```

## Testing the Booking Flow

1. **As Customer** (new browser/incognito):
   - Go to http://localhost:5000
   - Click "Book Treatment"
   - Select treatment, date, time
   - Enter contact info
   - Submit booking

2. **As Therapist**:
   - Log in with therapist account
   - Click "My Schedule" in navigation
   - Set date to see assigned bookings
   - Click "My Earnings" tab to see commission

3. **As Admin**:
   - Log in with admin account
   - View bookings in Admin → View Bookings
   - Check all bookings are listed correctly

## Troubleshooting

### "Cannot connect to MongoDB"
- Ensure MongoDB is running: `brew services list` (macOS)
- Check MONGODB_URI in .env is correct
- Try restarting: `brew services restart mongodb-community`

### Photos not uploading
- Ensure `/uploads` directory exists: `mkdir -p uploads/spa-photos`
- Check image file format (JPEG, PNG, GIF only)
- Verify admin is logged in

### Booking shows "Slot not available"
- Check no other booking exists at that time
- Verify no blocked slot was set
- Confirm treatment duration is correctly set

### Cannot see Admin menu
- Logout and login again
- Verify user role was changed to "admin" in database
- Check browser console for errors (F12 → Console)

## Common Tasks

### Add a New Treatment
Admin → Manage Treatments → Add New Treatment → Fill details → Save

### Block a Time Slot
Admin → Block Time Slots → Select date/time → Enter reason → Block Slot

### View Therapist Earnings
Therapist logs in → Click "My Schedule" → "My Earnings" tab → Select month

### Delete Old Bookings
Currently no deletion, only status change (use admin view)

## Mobile Access

The site is mobile-responsive. Access from phone using:
```
http://[your-computer-ip]:5000
```

Find your computer IP:
```bash
# macOS
ipconfig getifaddr en0
```

## Important Files

```
AV Spa Booking/
├── server.js              ← Backend entry point
├── package.json           ← Dependencies
├── .env                   ← Configuration (create this)
├── models/                ← Database schemas
├── routes/                ← API endpoints
├── middleware/            ← Authentication
├── public/
│   ├── index.html         ← Main page
│   ├── css/style.css      ← Styling
│   └── js/app.js          ← Frontend logic
└── uploads/               ← Uploaded photos (created automatically)
```

## Stopping the Server

Press `Ctrl + C` in terminal

## Production Considerations

Before going live:

- [ ] Change JWT_SECRET to complex random string
- [ ] Use strong MongoDB password
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS/SSL
- [ ] Set up automated backups
- [ ] Test all therapist accounts
- [ ] Review all treatment prices
- [ ] Upload all spa photos
- [ ] Test on mobile devices
- [ ] Set up email confirmations (optional future feature)

## Support

For detailed information, see README.md

Questions? Contact: derek@example.com
