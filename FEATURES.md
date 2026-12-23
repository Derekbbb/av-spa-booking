# African Vineyard Spa Booking System - Complete Features

## Overview
A fully functional spa booking system for African Vineyard with multi-person support, treatment management, and therapist scheduling.

---

## 🎯 Core Features

### 1. Customer Booking Page
- **Single or Multiple Person Bookings**
  - Select 1 person or 2 people (couples/friends)
  - Each person can book independently
  - Customer names captured for 2-person bookings
  - Group size multiplier for pricing (single person groups)

- **Treatment Selection**
  - Multi-select treatment booking (click to select/deselect)
  - Visual checkmarks (✓) for selected treatments
  - Real-time pricing calculation
  - 59 available treatments across 8 categories:
    - Massages (17 treatments)
    - Grooming (7 treatments)
    - Couples treatments (7 treatments)
    - Facials (12 treatments)
    - Chemical peels (4 treatments)
    - Nails (8 treatments)
    - Wellness (4 treatments)

- **Date & Time Booking**
  - Calendar date picker
  - Automatic time slot generation (1-hour slots)
  - Operating hours:
    - Monday-Saturday: 08:00 - 20:00
    - Sunday: 08:00 - 13:00
  - Time slots automatically account for treatment duration
  - Sequential scheduling for multiple treatments
  - 15-minute gap enforcement between different customers
  - Green (available) / Grey (booked) slot visualization

- **Couples Massage Special Handling**
  - If both customers select "Couples Massage", they share one treatment slot
  - If only one person selects it, booking fails with message
  - Additional treatments scheduled after couples massage

---

## 👥 Two-Person Booking Workflow

### Setup
1. Click "2 People" button at top of booking page
2. Enter names for both people
3. Use dropdown to switch between "Person 1" and "Person 2"

### Selection Process
- **Person 1 Treatments**: Select treatments while dropdown shows "Person 1"
- **Switch to Person 2**: Change dropdown to "Person 2"
- **Person 2 Treatments**: Select different or same treatments
- Summary shows which person's treatments are currently selected

### Booking Process
- Select one date and start time for both people
- Both people's treatments are scheduled sequentially
- If both have Couples Massage, it's booked together
- Each person's other treatments scheduled after Couples Massage
- Confirmation shows both people's names and their individual treatments

---

## 📋 Treatment Menu

### Massages (17)
- Hand and Arm Massage (30min - R350)
- Foot & Lower Leg Massage (30min - R350)
- African Deep Scalp Massage (30min - R380)
- Head, Neck & Shoulder Massage (50min - R570)
- Back, Neck & Shoulders (30min - R380 / 45min - R520)
- African Vineyard Full Body Massage (60min - R680)
- Back, Neck & Shoulder Massage Hot Stones (45min - R585)
- Spirit of Africa Rungu FBM Massage (60min - R780)
- African Rungu Warrior Massage (60min - R880)
- Full Body Massage Hot Stones (60min - R780)
- Manual Lymphatic Cupping Drainage (60min - R790)
- Full Body Exfoliation & Wrap (60min - R680)
- Back Exfoliation with Shower (30min - R380)
- Back Exfoliation & BNS (75min - R840)
- Mom-to-Be Massage (45min - R530)
- The Executive Refresh Massage (45min - R450)

### Grooming (7)
- Precision Nose Wax (15min - R60)
- Ear Wax Grooming (15min - R60)
- The Gentleman's Facial & Grooming (60min - R550)
- Gentleman's Back, Neck & Shoulder (45min - R530)
- Gentleman's Full Body Massage (60min - R720)
- Men's Hand or Foot Express Grooming (30min - R280)
- The Boss Manicure or Pedicure (60min - R400)

### Couples Treatments (7)
- Couples Massage (30min - R680pp / 45min - R800pp)
- The Celebration Couples (30min - R550pp / 45min - R670pp)
- The Harmonious Journey Couples (60min - R990pp)
- Vineyard Date Night (30min - R680 / 45min - R800)

### Facials (12)
- Hydrating Honeybush Skin Treatment (45min - R450)
- Lipid Rich Skin Treatment (60min - R490)
- Vitamin C Skin Treatment (60min - R490)
- Dermal Extraction Skin Treatment (60min - R490)
- Dermal Detoxification & Purifying (60min - R490)
- Vita-Gel Skin Treatment (60min - R470)
- Phytic Clay Skin Treatment (60min - R490)
- Phyto Enzyme Compounding PEC (60min - R520)
- Hand and Arm De-Aging Treatment (45min - R450)
- Eye Zone Treatment Add-on (15min - R150)
- Melano Bright (Pigmentation) (15min - R150)
- Niacinamide Treatment (15min - R150)

### Chemical Peels (4)
- AHA + Chemipeel Treatment (60min - R690)
- D-Age 5 Chemipeel Treatment (60min - R690)
- TCA 8% & 12% Chemipeel Treatment (45min - R550)
- DRM Resurface Peel (60min - R750)

### Nails (8)
- Express Manicure (30min - R280)
- Express Pedicure (30min - R280)
- Luxurious Manicure (60min - R395)
- Luxurious Pedicure (60min - R395)
- Luxurious Pedicure with Gel-It (90min - R495)
- Gel Toes Removal (15min - R40)
- Phyto Heel Treatment with PEC (45min - R480)
- Heel Therapy (40min - R460)

### Wellness (4)
- Hot Rock Sauna (20min - R120)
- Hydrotherapy (30min - R150)
- Herbal Bath (15min - R105)
- FIR Sauna Dome (45min - R420)

---

## 🔐 Admin Panel

### Login
- Email: `admin@example.com`
- Password: `admin123`

### Treatment Management
- **View all treatments** with pricing and duration
- **Add new treatments** with name, duration, and price
- **Upload treatment menu** from CSV file
- **Export bookings** to CSV for analysis

### Booking Management
- **View all bookings** by date
- **Block time slots** for maintenance or unavailability
- **Clear bookings** (testing only)

### Therapist Management
- **Assign therapists** to treatments
- **Set commission rates** per therapist
- **View therapist schedule** and earnings

### Spa Photo Gallery
- **Upload spa photos** for homepage display
- **Manage photo gallery** with preview

---

## 👨‍⚕️ Therapist Portal

### Login
- Separate login for each therapist
- Username/email and password required

### Schedule View
- **Date picker** to view schedule
- **Therapist selector** dropdown
- **Daily schedule** with:
  - Treatment names
  - Customer names and contact info
  - Appointment times and durations
  - Pricing and group size

### Earnings Calculator
- **Monthly commission earnings** display
- **Commission rate** (set by admin)
- **Total bookings** for the month
- **Commission amount** (before tax)

---

## 📱 Responsive Design
- Fully responsive for desktop, tablet, and mobile
- Touch-friendly buttons and controls
- Optimized layout for screens 320px to 2560px wide
- Professional African Vineyard color scheme

---

## 💾 Data Storage
- All bookings stored in browser's localStorage
- Persistent across sessions
- No server required
- Admin can clear all data for testing

---

## 🎨 Design Features
- Elegant African Vineyard color scheme (browns, creams, gold accents)
- Professional typography using Georgia serif
- Smooth animations and transitions
- Clear visual feedback for all interactions
- Accessible color contrast ratios

---

## 🔧 Technical Details

### Technologies
- Pure HTML5
- Vanilla JavaScript (no frameworks)
- CSS3 with responsive design
- LocalStorage for data persistence
- No external dependencies

### File Structure
- `index.html` - Main application UI (761 lines)
- `app.js` - Application logic (1161 lines)
- `init-db.js` - Database initialization (86 lines)

### Key Classes & Methods
- `BookingSystem` - Main application class
- `addBooking()` - Create new booking
- `loadTreatments()` - Display treatment cards
- `loadTimeSlots()` - Generate available time slots
- `selectTreatment()` - Multi-select treatment logic
- `showConfirmationMultiple()` - Display booking confirmation

---

## ✅ Testing Checklist

- [x] Single person booking with multiple treatments
- [x] Two person booking with per-person treatments
- [x] Couples Massage special handling
- [x] Date and time slot selection
- [x] Time slot conflict detection
- [x] Admin login and treatment management
- [x] Therapist login and schedule view
- [x] Commission earnings calculation
- [x] Mobile responsiveness
- [x] localStorage persistence

---

## 🚀 Usage

### For Customers
1. Navigate to booking page
2. Select 1 or 2 people
3. If 2 people, enter names
4. Select treatments (click to toggle)
5. Choose date and time slot
6. Enter contact details
7. Submit booking
8. View confirmation

### For Admin
1. Login with admin credentials
2. Manage treatments and time slots
3. View all bookings
4. Assign therapists and set commissions
5. Upload spa photos

### For Therapists
1. Login with therapist credentials
2. View your schedule for selected date
3. See all appointment details
4. View your monthly earnings

---

## Notes
- System operates without MongoDB (all data in localStorage)
- Perfect for testing and development
- Can be extended with backend API
- All bookings marked with treatment details and customer info
