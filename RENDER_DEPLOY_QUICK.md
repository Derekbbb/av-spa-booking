# 🚀 Deploy to Render - African Vineyard Spa Booking

**Estimated Time**: 15 minutes  
**Cost**: FREE (Render free tier)

---

## 📋 What You Need

1. A GitHub account (free) - https://github.com/signup
2. A Render account (free) - https://render.com
3. The code on GitHub

---

## ⚡ Step-by-Step Guide

### STEP 1: Push Your Code to GitHub (5 minutes)

**If you don't have Git installed:**
```bash
# macOS: Install Git using Homebrew
brew install git

# Configure Git
git config --global user.name "Derek Botha"
git config --global user.email "your.email@example.com"
```

**Initialize and push your code:**
```bash
cd "/Users/derekbotha/Documents/Claude/AV Spa Booking"

# Initialize Git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: AV Spa Booking System - localStorage version"

# Go to GitHub and create a new repository:
# 1. Visit: https://github.com/new
# 2. Repository name: av-spa-booking
# 3. Description: "African Vineyard Spa Booking System"
# 4. Set to PUBLIC
# 5. Click "Create repository"
# 6. Copy the commands shown

# Then run these in your terminal (replace YOUR-USERNAME):
git remote add origin https://github.com/YOUR-USERNAME/av-spa-booking.git
git branch -M main
git push -u origin main
```

**Result**: Your code is now on GitHub! ✅

---

### STEP 2: Deploy to Render (5 minutes)

1. **Go to Render**: https://render.com
2. **Sign up** (free) or **log in**
3. Click **"New +"** → **"Web Service"**
4. Click **"Connect a repository"**
5. **Search for**: `av-spa-booking`
6. **Select** it and click **Connect**
7. **Fill in the form:**
   - **Name**: `av-spa-booking`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Select **Free** (should be default)

8. Click **"Create Web Service"**
9. **Wait 2-3 minutes** for deployment
10. ✅ **Your site is live!** You'll see a URL like:
    ```
    https://av-spa-booking.onrender.com
    ```

---

## ✅ Verify It Works

1. **Visit your URL** in a browser
2. You should see the booking homepage
3. **Test these features:**
   - View treatments ✅
   - Try booking a treatment ✅
   - Open Admin panel (top right) ✅
   - Test multi-person booking ✅

**If it doesn't work**: 
- Check the **Logs** tab in Render dashboard
- Restart the service: Menu → Restart Service

---

## 📱 Share Your Website

Your booking link is now: **`https://av-spa-booking.onrender.com`**

Share this with:
- ✅ Therapists (they can view their schedule)
- ✅ Customers (they can book treatments)
- ✅ Your staff (they can manage the system)

---

## 🔧 Making Changes After Launch

**To update the website:**

```bash
cd "/Users/derekbotha/Documents/Claude/AV Spa Booking"

# Make your changes to files
# Then commit and push:

git add .
git commit -m "Update: Description of changes"
git push origin main
```

**Render will automatically redeploy!** ✅ (Takes ~1-2 minutes)

---

## 📊 Monitoring

**Daily checks:**
- Visit your Render URL
- Test a booking
- Check admin panel

**Dashboard:**
- Go to https://dashboard.render.com
- Click your service name
- View Logs, Metrics, etc.

---

## 🌐 Custom Domain (Optional)

**To use your own domain** (e.g., `bookings.africanvineyard.co.za`):

1. In Render dashboard → Your Service → Settings
2. Find "Custom Domains"
3. Add your domain
4. Follow DNS instructions from your domain provider
5. Wait 24 hours for DNS to propagate

---

## 🆘 Troubleshooting

### "502 Bad Gateway" or won't start
- Check Logs in Render dashboard
- Restart: Menu → Restart Service
- Verify package.json exists and npm install works locally

### "Site is loading slowly"
- Render's free tier can be slow on first access
- Wait 30 seconds, reload
- If persistent, upgrade to paid plan

### "Data disappeared after restart"
- This is normal! Data is stored in browser localStorage
- When Render restarts, server resets but browser data persists
- **Solution**: Store data in a database (MongoDB) in Phase 2

---

## 🎁 Future Enhancements

**Phase 2 (Coming Later):**
- ✅ Email notifications for bookings
- ✅ SMS reminders
- ✅ Payment integration
- ✅ Database persistence
- ✅ Advanced reporting

---

## ✨ You're Done!

Your spa booking system is now **LIVE ON THE INTERNET** 🎉

**Website**: https://av-spa-booking.onrender.com  
**Share this link** with therapists and customers!

---

## 📞 Support

**Questions?** Contact Derek Botha: +27 60 503 8449

---

**Timeline:**
- ⏱️ 5 min - Push to GitHub
- ⏱️ 5 min - Deploy to Render
- ⏱️ 3 min - Verify working
- ⏱️ **Total: ~15 minutes** ✅

**Let's go live!** 🚀✨
