# 🚀 Deploy to Render - Complete Guide

**Estimated Time**: 20-30 minutes  
**Cost**: FREE (Render free tier + MongoDB Atlas free tier)

---

## 📋 What You'll Need

1. A GitHub account (free)
2. A Render account (free)
3. A MongoDB Atlas account (free)
4. The code on GitHub

**Don't have GitHub?** Create one at https://github.com/signup

---

## ⚡ QUICK START (Follow in Order)

### STEP 1: Set Up MongoDB Atlas (5 minutes)

MongoDB is where all bookings, users, and treatments are stored. It's free and cloud-based.

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Click "Sign up with Email"
3. Fill in details and create account
4. Verify email
5. Create your first free cluster:
   - Choose a cloud provider (AWS recommended)
   - Choose region closest to South Africa (or EU)
   - Leave all defaults
   - Click "Create"
6. Wait 3-5 minutes for cluster to deploy
7. When ready, click "Connect"
8. Choose "Drivers" > "Node.js"
9. Copy the connection string that looks like:
   ```
   mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/av-spa-booking?retryWrites=true&w=majority
   ```
10. **Replace USERNAME and PASSWORD with the credentials you just created**
11. **Keep this string safe - you'll need it!**

**Example format:**
```
mongodb+srv://admin:MyPassword123@cluster0.abcd123.mongodb.net/av-spa-booking?retryWrites=true&w=majority
```

---

### STEP 2: Create .env File (2 minutes)

1. In the AV Spa Booking folder, create a file named `.env` (no .example)
2. Copy this content:

```
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/av-spa-booking?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-string-change-this-to-something-random-like-abc123xyz789
NODE_ENV=production
UPLOAD_DIR=./uploads
```

3. **Replace:**
   - `MONGODB_URI` with your MongoDB connection string from Step 1
   - `JWT_SECRET` with a random string (like: `AvSpaSuperSecret2026!@#$%`)

**Save the file!**

---

### STEP 3: Push Code to GitHub (5 minutes)

#### If you don't have Git installed:
```bash
# Install Git
brew install git

# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

#### Push your code:
```bash
cd "/Users/derekbotha/Documents/Claude/AV Spa Booking"

# Initialize Git repo
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: AV Spa Booking System"

# Create new repo on GitHub (do this next):
# 1. Go to https://github.com/new
# 2. Name: av-spa-booking
# 3. Description: "African Vineyard Spa Booking System"
# 4. Make it PUBLIC
# 5. Click "Create repository"
# 6. Copy the commands shown (they'll look like below)

# Then run these commands (replace USERNAME):
git remote add origin https://github.com/YOUR-USERNAME/av-spa-booking.git
git branch -M main
git push -u origin main
```

**Result**: Your code is now on GitHub at `https://github.com/YOUR-USERNAME/av-spa-booking`

---

### STEP 4: Deploy to Render (5 minutes)

1. Go to: https://render.com (create account if needed)
2. Click "New" → "Web Service"
3. Click "Connect a repository"
4. Search for "av-spa-booking" and select it
5. Fill in:
   - **Name**: `av-spa-booking`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (automatically selected)
6. Click "Advanced" and add Environment Variables:
   - `PORT` = `10000`
   - `MONGODB_URI` = Paste your MongoDB connection string
   - `JWT_SECRET` = Your secret string
   - `NODE_ENV` = `production`
   - `UPLOAD_DIR` = `./uploads`

7. Click "Create Web Service"
8. Wait 3-5 minutes while it deploys
9. When complete, you'll see a URL like: `https://av-spa-booking.onrender.com`

**That's your live website!** 🎉

---

## ✅ Verify It's Working

1. Go to your Render URL (e.g., https://av-spa-booking.onrender.com)
2. You should see the booking system homepage
3. Try these:
   - Register a new account
   - View treatments (empty at first)
   - View gallery (empty at first)
   - Login with your new account

**If it doesn't work**: Check "Logs" in Render dashboard for error messages

---

## 📸 Initial Setup (Do This Now)

1. **Create Admin Account:**
   - Register a new account
   - Contact Derek to upgrade your role to 'admin' (he'll do this in MongoDB)

2. **Add Treatments:**
   - Login as admin
   - Go to "Manage Treatments"
   - Add all spa treatments from your menu

3. **Upload Spa Photos:**
   - Go to "Manage Photos"
   - Upload 5-10 beautiful spa photos

4. **Create Therapist Accounts:**
   - Create accounts for each therapist
   - Ask Derek to set their role to 'therapist'
   - Add their commission rates

5. **Test Booking:**
   - Create a customer account
   - Book a treatment
   - Verify therapist can see it

---

## 🎁 Bonus: Custom Domain

**To use your own domain (e.g., bookings.africanvineyard.co.za):**

1. In Render dashboard, go to your service
2. Click "Settings" → "Custom Domain"
3. Add your domain
4. Follow instructions to update DNS records with your domain provider
5. Wait 24 hours for DNS to update

---

## 🔄 Updating After Launch

**To push new changes:**

```bash
cd "/Users/derekbotha/Documents/Claude/AV Spa Booking"
git add .
git commit -m "Update: Added new features"
git push origin main
```

Render will automatically redeploy!

---

## 🆘 Troubleshooting

### "App won't start" or "502 error"
- Check Render logs (Logs tab in dashboard)
- Verify MongoDB URI is correct
- Restart the service (Render dashboard → Menu → Restart)

### "Cannot connect to database"
- Verify MongoDB Atlas cluster is running
- Check connection string has correct username/password
- Whitelist your IP in MongoDB Atlas (should be automatic)

### "Photos not uploading"
- Photos will store in Render's temporary storage (they'll be deleted if service restarts)
- For permanent storage: We can set up AWS S3 later

### "Pages look broken"
- Clear browser cache (Cmd+Shift+Delete)
- Reload page

---

## 📊 Monitoring

**Check Your App Daily:**
1. Visit your Render URL
2. Test basic functions
3. Check if bookings are showing

**Weekly:**
- Review Render dashboard for errors
- Check database usage in MongoDB Atlas

---

## 🎯 Next Steps After Launch

1. ✅ Verify everything works
2. ✅ Train staff on the system
3. ✅ Announce website to customers
4. ✅ Monitor for the first week
5. 📌 Plan Phase 2:
   - Email notifications
   - SMS reminders
   - Payment integration
   - Better photo gallery

---

## 📞 Support

**Derek Botha**: +27 60 503 8449

---

## 🎉 You're Almost There!

Your live booking system will be ready in 30 minutes!

**Timeline:**
- ⏱️ 5 min - MongoDB setup
- ⏱️ 2 min - Create .env
- ⏱️ 5 min - Push to GitHub
- ⏱️ 5 min - Deploy to Render
- ⏱️ 10 min - Verify working
- ⏱️ Total: **~30 minutes**

---

**Let's make it happen!** 🚀✨

*Once you complete these steps, let Derek know and he can help with final setup and staff training.*
