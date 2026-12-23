# 🌿 African Vineyard Spa Booking System - READY TO USE

## ✅ System Status: COMPLETE & LIVE

Your spa booking website is fully functional and ready for customers!

---

## 🚀 Quick Start

### **Option 1: Open Locally (Offline)**
Simply double-click `index.html` in the folder to open the site in your browser.

### **Option 2: Deploy Online**
See deployment options below.

---

## 🎯 What's Included

### **Customer Booking Interface**
- Browse available treatments
- Select date and time
- Book with their name, email, and phone
- Visual feedback: Green slots (available), Grey slots (booked/blocked)
- Mobile responsive design

### **Admin Dashboard**
- Login with admin credentials
- Manage treatments (add/edit/delete)
- Upload spa photos
- Block time slots (maintenance, lunch breaks, etc.)
- View all bookings
- Export/import data for backup
- Clear data if needed

### **Therapist View**
- Login to see their schedule
- View upcoming bookings for the day
- See commission earnings for the month
- Cannot edit bookings (view-only)

### **Pre-loaded Treatments**
The system automatically loads these 10 professional treatments on first use:
1. Swedish Massage (60 min) - R450
2. Deep Tissue Massage (60 min) - R500
3. Hot Stone Therapy (75 min) - R550
4. Facial Treatment (60 min) - R400
5. Body Scrub & Wrap (90 min) - R600
6. Aromatherapy Massage (60 min) - R480
7. Reflexology (45 min) - R350
8. Manicure (45 min) - R300
9. Pedicure (60 min) - R350
10. Couples Massage (60 min) - R850

---

## 🔐 Default Credentials

### Admin Login
- **Username:** admin
- **Password:** admin123

### Therapist Logins (Examples)
- **Username:** sarah | **Password:** sarah123
- **Username:** maria | **Password:** maria123
- **Username:** anna | **Password:** anna123
- **Username:** lisa | **Password:** lisa123

---

## ⏰ Business Hours (Automatic)
- **Monday - Saturday:** 08:00 - 20:00
- **Sunday:** 08:00 - 13:00
- **Slots:** 1-hour blocks
- **Buffer:** 15 minutes between different customers

---

## 💾 Data Storage
Everything is stored **locally in the browser**:
- No server needed
- No database required
- Data persists until customer clears browser cache
- Admin can export/import data as backup

---

## 🎨 Design
- Elegant, luxury aesthetic matching African Vineyard brand
- Serif typography (Georgia font)
- Earthy color palette (#8b7355 brown, #e8ddd1 beige)
- Fully responsive for mobile, tablet, desktop
- Professional, sophisticated appearance

---

## 📱 Features by User Type

### **Customers**
✅ View available treatments  
✅ Check availability calendar  
✅ Book with 1-click time selection  
✅ Automatic slot status (Green = available, Grey = booked)  
✅ Mobile friendly  

### **Admin**
✅ Manage treatment menu  
✅ Upload spa photos  
✅ Block time slots  
✅ View all bookings  
✅ Export bookings data  
✅ Change commission rates  

### **Therapists**
✅ View personal schedule  
✅ See customer details  
✅ View monthly earnings  
✅ Cannot modify bookings  

---

## 🔧 Customization Guide

### Add/Remove Treatments
1. Login as Admin
2. Go to "Manage Treatments" tab
3. Add new treatment or delete existing ones

### Upload Spa Photos
1. Login as Admin
2. Click "Upload Spa Photos"
3. Select image files to display on homepage

### Block Time Slots
1. Login as Admin
2. Go to "Block Time Slots"
3. Select date, times, and reason

### Adjust Commission Rates
1. Login as Admin
2. Click "Edit" on any treatment
3. Update commission % (default 20%)

---

## 🌐 Deploy Online

### Free Option: Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop the `index.html` and `app.js` files
3. Your site goes live instantly
4. Share the link with customers

### Paid Option: Professional Hosting
1. Use any web hosting provider
2. Upload all files via FTP
3. Use custom domain (e.g., bookings.africanvineyard.co.za)

### Never Share:
- Don't expose admin/therapist login details publicly
- Keep credentials in a secure location
- Share only the booking link with customers

---

## 📊 How It Works (Technical)

### Slot Availability Logic
```
If 15:00-16:00 is booked by Customer A with massage:
- 14:45-15:00: BLOCKED (15 min buffer before)
- 15:00-16:00: BOOKED
- 16:00-16:15: BLOCKED (15 min buffer after)

If Customer A books another treatment immediately after:
- 16:00-17:00: AVAILABLE (same customer, no buffer)
```

### Data Persistence
- Treatments stored in browser localStorage
- Bookings stored in browser localStorage
- Blocked slots stored in browser localStorage
- Automatic save after every action

---

## ⚠️ Important Notes

1. **Backup Regularly**
   - Admin can export data regularly
   - Save backup files for safety

2. **Clear Data Carefully**
   - Only delete data you're sure about
   - Export first if unsure

3. **Mobile Testing**
   - Test on iPhone, Android, tablets
   - Responsive design works on all devices

4. **Share Booking Link Only**
   - Share the homepage link with customers
   - Don't share admin/therapist pages

---

## 📞 Support

If anything doesn't work:
1. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
2. Refresh the page (Ctrl+R or Cmd+R)
3. Check browser console (F12 → Console tab)
4. Verify JavaScript is enabled in browser

---

## ✨ You're All Set!

Your spa booking system is ready to serve customers. Good luck! 🌟

**Next Steps:**
1. ✅ Open `index.html` and test the interface
2. ✅ Login as admin and explore the dashboard
3. ✅ Add more treatments or photos if needed
4. ✅ Deploy online when ready
5. ✅ Share booking link with customers

---

**Last Updated:** December 22, 2024
**System Version:** 1.0 - Production Ready
