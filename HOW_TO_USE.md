# 🧘 African Vineyard Spa Booking System - Quick Start

## ✨ What You Have

A complete, **offline spa booking system** that works in any web browser on any device (phone, tablet, computer). **No internet needed once loaded!** Data saves automatically in your browser.

---

## 🚀 How to Open (Choose One)

### Option 1: Double-Click (Easiest)
1. Find `index.html` in your folder
2. Double-click it
3. It opens in your browser - **Done!**

### Option 2: Drag & Drop
1. Open your web browser (Chrome, Safari, Firefox, Edge)
2. Drag `index.html` into the browser window
3. **Done!**

### Option 3: Right-Click → Open With
1. Right-click `index.html`
2. Select "Open With" → Choose your browser
3. **Done!**

---

## 📱 Mobile & Desktop Friendly

✅ Works perfectly on:
- 📱 iPhones & iPads (Safari)
- 📱 Android phones (Chrome)
- 💻 MacBooks (Chrome, Safari)
- 💻 Windows PCs (Chrome, Edge, Firefox)
- 💻 Tablets

The website automatically adjusts to any screen size!

---

## 🎯 Three Main Views

### 1. 📅 BOOK NOW (Customer View)
**What it does**: Customers book spa treatments

**Steps**:
1. Select a treatment
2. Pick a date
3. Choose an available time slot (green = available, grey = booked)
4. Enter name, email, phone
5. Click "Confirm Booking"
6. ✅ Done! Booking saved

**Visual Feedback**:
- 🟢 **Green slots** = Available to book
- 🔘 **Grey slots** = Already booked or blocked
- 🟡 **Selected slot** = The one you chose

---

### 2. ⚙️ ADMIN PANEL
**What it does**: Manage the spa business

**Can do**:

#### Add Treatments
- Name (e.g., "Swedish Massage")
- Duration (e.g., 60 minutes)
- Price (e.g., 450 Rand)
- Description
- Therapist name
- Commission % (how much therapist earns)

#### Manage Treatments
- View all treatments
- Delete treatments

#### Block Time Slots
- Block specific times when spa is closed
- Block for lunch breaks, maintenance, etc.
- These times won't be available to book

#### View All Bookings
- See every booking ever made
- Customer names, phone, email
- Cancel bookings if needed

#### Export/Import Data
- **Export**: Download all data as a file (backup)
- **Import**: Load data from a backup file
- **Clear**: Delete everything (WARNING: Permanent!)

---

### 3. 👥 THERAPIST VIEW
**What it does**: Therapists see their schedule and earnings

**Features**:

#### View Schedule
- Select therapist name
- Pick any date
- See all their bookings for that day
- Customer details for each booking

#### Monthly Earnings
Shows:
- Total bookings this month
- Commission rate (%)
- Total revenue from bookings
- **💰 Your earnings** (what therapist gets paid)

---

## 💾 Data Storage

**Everything is saved automatically in your browser's local storage:**
- ✅ Treatments
- ✅ Bookings
- ✅ Blocked slots
- ✅ All customer info

**When you close the browser, data stays!**

**Backup your data:**
1. Go to Admin Panel
2. Click "📥 Export Data"
3. This downloads a `.json` file - **keep this safe!**

**Restore from backup:**
1. Go to Admin Panel
2. Click "📤 Import Data"
3. Select your `.json` backup file
4. All data restored!

---

## 🎨 Color Scheme

Matches African Vineyard's professional branding:
- 🟢 Sage Green (#6B8E5D) - Primary
- 🟡 Gold (#B8860B) - Accent
- 🟤 Beige (#E8DDD1) - Background
- 🟢 Bright Green (#90EE90) - Available slots
- 🔘 Grey - Booked/blocked slots

---

## ⚙️ Important Features

### Automatic Time Management
- **08:00 - 20:00** Monday to Saturday
- **08:00 - 13:00** Sundays only
- Slots are **1 hour each**
- **15-minute gap** between different customers (same customer can book back-to-back)

### Slot Conflicts Prevented
- If a 60-min treatment is booked at 10:00
- Times 09:45 - 11:15 are unavailable (includes 15-min buffer)
- Next customer can book at 11:15 or later

### No Backend Needed
- Everything runs in your browser
- No internet connection required
- No server to manage
- No database to maintain
- Perfect for starting out!

---

## 📋 Setup Instructions (5 minutes)

### Step 1: Add Treatments
1. Click **Admin Panel** tab
2. Scroll to "Add Treatment" section
3. Enter treatment details:
   - Name: e.g., "Swedish Massage"
   - Duration: 60 (minutes)
   - Price: 450 (Rand)
   - Therapist: e.g., "Sarah"
   - Commission: 20 (%)
4. Click "Add Treatment"
5. Repeat for all your treatments

### Step 2: (Optional) Block Time
1. In Admin Panel, go to "Block Time Slots"
2. Select date
3. Set start & end times (e.g., 12:00 - 13:00 for lunch)
4. Add reason: "Lunch Break"
5. Click "Block Slots"

### Step 3: Test Booking
1. Click **Book Now** tab
2. Select a treatment
3. Pick today's date
4. Select an available time (green)
5. Enter fake customer info
6. Click "Confirm Booking"
7. Check **Admin Panel** to see the booking

### Step 4: Check Therapist View
1. Click **Therapist** tab
2. Select a therapist name
3. See today's bookings
4. See monthly earnings

---

## 🔧 Troubleshooting

### "No treatments showing in Book Now"
**Solution**: Go to Admin Panel and add treatments first

### "All time slots are grey"
**Solutions**:
- Check if that time is blocked in Admin Panel
- Check if other bookings overlap
- Try a different date

### "Data disappeared after I closed browser"
**Solution**: Browser was set to delete local storage on close
- Settings → Privacy → Make sure "Save browsing data" is ON
- Alternatively, export data regularly as backup

### "I want to clear everything and start over"
**Solution**: Admin Panel → "Clear All Data" (Warning: Permanent!)

### "Website looks broken on my phone"
**Solution**: Try a different browser (Chrome works best on Android)

---

## 📱 Sharing the Website

### For customers to book online:

**Local Network** (everyone on same WiFi):
1. Open folder containing `index.html`
2. Right-click `index.html`
3. Send to → Email (or just share the file)
4. They double-click it to open

**OR on a web server** (if you have one):
1. Upload `index.html` and `app.js` to your server
2. Share the URL
3. Everyone can access from anywhere

**OR simple file sharing**:
1. Send `index.html` via email/WhatsApp/cloud storage
2. Recipients download and open in browser

---

## 🎁 Key Benefits

✅ **No Backend Required** - Works completely offline  
✅ **No Database** - Data stored in browser  
✅ **No Cost** - Free to use forever  
✅ **Mobile Friendly** - Works on any device  
✅ **Data Backup** - Export anytime  
✅ **Fast** - Instant loading and response  
✅ **Professional** - Beautiful, branded design  
✅ **Simple to Use** - Intuitive interface  

---

## 🚀 Future Enhancements

If you want to upgrade later:
- Email confirmations when bookings made
- SMS reminders to customers
- Online payment processing
- More detailed reports
- Photo gallery for spa
- Integration with website

(But the current version is complete and production-ready!)

---

## 📞 Support

Having issues? Check:
1. This guide (look for your problem above)
2. Try a different browser
3. Try clearing browser cache

---

## 🎉 You're All Set!

Your spa booking system is ready to use!

**Next step**: Double-click `index.html` and start adding treatments! 🧘‍♀️

---

*Created: December 2024*  
*For: African Vineyard Spa, Upington*  
*Status: Ready to Use*
