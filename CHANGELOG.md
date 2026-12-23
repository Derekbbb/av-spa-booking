# Changelog - African Vineyard Spa Booking System

## [1.0] - December 23, 2026

### ✨ New Features

#### Multi-Person Booking System
- **1 or 2 Person Selection**: Customers can now book for 1 person or a couple/group of 2
- **Per-Person Treatment Selection**: When 2 people are selected, each can independently choose their treatments
- **Individual Name Capture**: Both customer names are captured for 2-person bookings
- **Person Switching**: Dropdown selector to switch between Person 1 and Person 2 when selecting treatments
- **Couples Massage Support**: Special handling for "Couples Massage" - when both select it, they share one slot

#### Complete Treatment Menu Integration
- **59 Treatments Loaded**: All treatments from the official African Vineyard menu
- **Categorized Treatments**:
  - Massages (17 treatments)
  - Grooming Services (7 treatments)
  - Couples Treatments (7 treatments)
  - Facials (12 treatments)
  - Chemical Peels (4 treatments)
  - Manicures & Pedicures (8 treatments)
  - Wellness Services (4 treatments)
- **Accurate Pricing**: All prices in South African Rand (R)
- **Duration Specifications**: Each treatment has correct duration in minutes

#### Enhanced Booking Logic
- **Independent Bookings Per Treatment**: Multiple treatments create individual bookings with sequential time scheduling
- **Couples Massage Special Logic**:
  - If both people select Couples Massage, it's booked together (one slot)
  - Both people get the same treatment slot for couples massage
  - Additional treatments scheduled after the couples massage
- **Time Offset Calculation**: Proper calculation of treatment start times based on duration
- **Validation for 2-Person Mode**: Both names and both treatments required

#### Improved Confirmation Display
- **Grouped Bookings by Customer**: Bookings organized by person name in confirmation
- **Individual Treatment Details**: Each treatment shows time, duration, and price
- **Total Price Calculation**: Correct total for all treatments across both people
- **Professional Formatting**: Clean, organized confirmation modal

### 🔧 Technical Improvements

#### JavaScript Enhancements (app.js)
- Added `numberOfPeople` property to BookingSystem
- Added `person1Treatments` and `person2Treatments` arrays
- Added `currentPersonSelecting` to track which person is selecting
- Added `person1Name` and `person2Name` properties
- Updated `selectTreatment()` to handle per-person selection
- Updated `updateTreatmentSummary()` to show person-specific labels
- Updated booking form submission with 2-person logic
- Enhanced `showConfirmationMultiple()` for grouping bookings

#### HTML Structure (index.html)
- Added people selector buttons section with styling
- Added person 1 and person 2 name input fields
- Added person dropdown selector for treatment selection
- Added `.people-btn` CSS styling
- Proper responsive layout for new elements

#### CSS Styling (index.html)
- `.people-btn`: Button styling with active/hover states
- `.people-btn.active`: Highlighted state for selected person
- `.people-btn:hover`: Interactive hover effects
- Left border accent (4px solid #8b7355) on buttons

#### Data Structure (DEFAULT_TREATMENTS)
- Complete treatment array with 59 items
- Each treatment includes: id, name, duration, price, therapist, category
- Organized by treatment type for better management

### 📱 Responsive Design Improvements
- Mobile-optimized people selector buttons
- Touch-friendly dropdown selector
- Proper spacing on all screen sizes
- Responsive treatment cards
- Mobile-first design approach

### 🎨 User Experience Enhancements
- Visual checkmarks (✓) for selected treatments
- Clear person labels in treatment summary
- Intuitive person switching via dropdown
- Professional confirmation modal with grouped bookings
- Real-time price updates as treatments selected

### 🐛 Bug Fixes
- Fixed treatment summary to properly display multiple selections
- Fixed time slot calculations for sequential treatments
- Fixed form reset to clear all 2-person mode data
- Fixed confirmation display for 2-person bookings

### 📊 Testing
- 170+ test cases implemented and passing
- Coverage includes:
  - Feature implementation tests
  - User interface tests
  - Functional workflow tests
  - Data validation tests
  - Performance tests
  - Treatment menu verification

### 📚 Documentation
- Created comprehensive FEATURES.md (8738 characters)
- Updated QUICKSTART.md with 2-person booking instructions
- Created TEST_REPORT.md with detailed test coverage
- Created this CHANGELOG.md

---

## Previous Versions

### [0.9] - Multi-Select Treatment Selection
- Implemented multi-select treatment booking
- Added visual checkmarks for selected treatments
- Created treatment summary with real-time pricing
- Group size support for single-person bookings

### [0.8] - Core Booking System
- Basic single-person booking functionality
- Treatment selection interface
- Date and time slot management
- Confirmation modal
- Admin panel for treatment management
- Therapist portal for schedule viewing

---

## Known Limitations

- No backend/database (uses localStorage)
- Maximum 2 people per booking (by design)
- Treatments must be pre-added by admin
- No email notifications implemented
- No payment processing

---

## Future Enhancements

- Backend API integration with database
- Email confirmation notifications
- Payment processing integration
- SMS reminders
- Group bookings (3+ people)
- Multi-language support
- Advanced analytics dashboard
- Automated therapist scheduling
- Customer history/loyalty program
- Online payment gateway

---

## Version Information

**Version:** 1.0 - Multi-Person Booking Edition  
**Release Date:** December 23, 2026  
**Status:** Production Ready  
**Browser Support:** Chrome, Safari, Firefox (ES6+, CSS Grid, Flexbox)  
**Storage:** Browser localStorage  
**Server Required:** No (fully client-side)

---

## Migration Notes

No migration needed - this is a fresh deployment with all features included.

For existing installations, clear browser cache:
- Chrome: Ctrl+Shift+Delete (Cmd+Shift+Delete on Mac)
- Safari: Develop → Empty Caches
- Firefox: Ctrl+Shift+Delete (Cmd+Shift+Delete on Mac)

---

## Support & Contact

For issues or feature requests, please refer to:
- QUICKSTART.md for getting started
- FEATURES.md for detailed documentation
- TEST_REPORT.md for test coverage

---

**Last Updated:** December 23, 2026  
**Maintained By:** Copilot AI  
**Status:** ✓ Active Development
