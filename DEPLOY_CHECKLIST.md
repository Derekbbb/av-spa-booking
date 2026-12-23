# Deployment Checklist - African Vineyard Spa Booking

## ✅ Pre-Deployment Verification

### 1. Code Review
- [ ] All files created successfully
- [ ] No syntax errors in JavaScript
- [ ] No TODO comments left in code
- [ ] Sensitive data removed from code
- [ ] .env.example doesn't contain real secrets

### 2. Dependencies
- [ ] npm install completed without errors
- [ ] package.json has correct scripts
- [ ] No security vulnerabilities: `npm audit`
- [ ] All required packages installed

### 3. Database
- [ ] MongoDB installed/accessible
- [ ] MONGODB_URI configured in .env
- [ ] Test connection successful
- [ ] Database name set to 'av-spa-booking'

### 4. Configuration
- [ ] .env file created from .env.example
- [ ] JWT_SECRET set to strong random string
- [ ] PORT set to 5000 (or preferred port)
- [ ] NODE_ENV set correctly
- [ ] UPLOAD_DIR directory exists

### 5. Frontend Files
- [ ] public/index.html exists and loads
- [ ] public/css/style.css loads and applies styling
- [ ] public/js/app.js loads without console errors
- [ ] All pages render correctly
- [ ] Forms are functional
- [ ] Navigation works

### 6. Backend Routes
- [ ] Server starts without errors
- [ ] No "PORT already in use" error
- [ ] API endpoints respond to requests
- [ ] CORS configured properly
- [ ] Static files served correctly

---

## 🚀 Launch Steps

### Step 1: Final Testing (30 min)
```bash
# 1. Clear browser cache
# 2. Start fresh MongoDB
brew services restart mongodb-community

# 3. Start application
npm start

# 4. Test in browser - all features
#    - Register account
#    - Login
#    - View treatments
#    - View gallery
#    - Book treatment
#    - Create admin account
#    - Add treatments
#    - Upload photos
#    - Add therapists
#    - View earnings
```

### Step 2: Production Configuration
```bash
# Edit .env for production
NODE_ENV=production
JWT_SECRET=generate-long-random-string
MONGODB_URI=use-production-database
```

### Step 3: Database Initialization (Optional)
```bash
# Add sample treatments
node init-db.js
```

### Step 4: First Admin Account
1. Navigate to http://localhost:5000
2. Register admin account
3. Update role to 'admin' in database

### Step 5: Initial Data Entry
1. Add all spa treatments from menu
2. Upload 5-10 spa photos
3. Create all therapist accounts
4. Set commission rates

### Step 6: Staff Training
1. Send therapist login credentials
2. Show how to view schedule
3. Explain earnings calculation
4. Test sample booking

---

## 📋 Launch Day Tasks

- [ ] 08:00 - Verify server is running
- [ ] 08:00 - Test all therapist logins
- [ ] 08:30 - Verify treatments are listed
- [ ] 09:00 - Confirm photos display correctly
- [ ] 09:00 - Test sample customer booking
- [ ] 09:00 - Verify therapist can see booking
- [ ] 09:00 - Confirm earnings show correctly
- [ ] 10:00 - Notify staff system is live

---

## 🔧 Post-Launch Maintenance

### Daily (5 min)
- [ ] Verify site is accessible
- [ ] Check for new bookings
- [ ] Monitor for errors (console logs)

### Weekly (30 min)
- [ ] Review booking statistics
- [ ] Check therapist schedule completeness
- [ ] Verify photo gallery displays well
- [ ] Test form submissions

### Monthly (1-2 hours)
- [ ] Review and calculate commissions
- [ ] Update treatment prices if needed
- [ ] Check error logs
- [ ] Backup database
- [ ] Update therapist info if changed

---

## 🆘 Emergency Procedures

### Application Won't Start
```bash
# Check port 5000 is free
lsof -ti:5000 | xargs kill -9

# Check MongoDB
brew services status mongodb-community

# Check .env file
cat .env

# View error logs
npm start 2>&1 | tee error.log
```

### Database Connection Error
```bash
# Verify MongoDB
mongosh

# Reset connection
brew services restart mongodb-community

# Check MONGODB_URI in .env
grep MONGODB_URI .env
```

### Bookings Not Working
```bash
# Check treatment duration values
# Verify no blocked slots overlap
# Restart server
npm start
```

### Photo Upload Failing
```bash
# Create directory
mkdir -p uploads/spa-photos

# Check permissions
ls -la uploads/

# Restart server
npm start
```

---

## 📞 Support Contact

**Derek Botha**
- Phone: +27 60 503 8449
- Email: derek@example.com (or reservations@africanvineyard.co.za)

---

## 🎉 Launch Confirmation

- [ ] All systems operational
- [ ] Admin accounts created
- [ ] Treatments loaded
- [ ] Photos uploaded
- [ ] Therapists trained
- [ ] Customers can book
- [ ] Go live announced
- [ ] Monitor for issues

---

**Deployment Date**: _______________  
**Deployed By**: _______________  
**Verification Complete**: _______________

