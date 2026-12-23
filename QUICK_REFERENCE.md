# DEPLOYMENT QUICK REFERENCE

## 🚀 Fast Track: Deploy in 15 Minutes

### 1. GitHub Setup
```bash
cd "/Users/derekbotha/Documents/Claude/AV Spa Booking"
git init
git add .
git commit -m "Initial commit"
# Then create repo at https://github.com/new
# and run the commands shown
```

### 2. Render Deploy
- Go to https://render.com
- Click "New" → "Web Service"
- Connect your GitHub repository: `av-spa-booking`
- Fill form:
  - Name: `av-spa-booking`
  - Build: `npm install`
  - Start: `npm start`
  - Plan: `Free`
- Click "Create"
- Wait 2-3 minutes ⏳

### 3. Your URL
```
https://av-spa-booking.onrender.com
```

### 4. Test & Share
- Visit URL in browser
- Test booking
- Share link with customers

---

## 📋 Files Created

| File | Purpose |
|------|---------|
| `package.json` | Node dependencies |
| `server.js` | Express server |
| `render.yaml` | Render config |
| `START_DEPLOYMENT.md` | Detailed guide |

---

## 💡 Key Details

- **Framework**: Express.js (Node)
- **Frontend**: Static HTML/CSS/JS
- **Data**: Browser localStorage
- **Database**: None needed
- **Cost**: FREE
- **Domain**: Free Render subdomain

---

## 🔧 After Deployment

To make changes:
```bash
# Edit files locally
git add .
git commit -m "Update: Description"
git push origin main
# Render redeploys automatically!
```

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| "502 error" | Check Render logs, restart service |
| "Won't start" | Verify package.json exists |
| "Pages broken" | Clear browser cache |
| "Port already in use" | Use different port or restart |

---

## ✨ What's Live

✅ 59 spa treatments  
✅ Single & group bookings  
✅ Admin dashboard  
✅ Therapist portal  
✅ Photo gallery  
✅ Earnings calculator  
✅ Mobile responsive  
✅ Available/booked slot management  

---

## 📱 Useful Links

- **Your App**: https://av-spa-booking.onrender.com (after deploy)
- **Render Dashboard**: https://dashboard.render.com
- **GitHub**: https://github.com
- **Docs**: START_DEPLOYMENT.md

---

**Let's go live! 🚀**
