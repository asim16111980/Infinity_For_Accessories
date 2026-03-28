# Railway Deployment Guide

## ⚠️ CRITICAL: Railway Build Configuration

The app crashes on Railway because devDependencies are not installed during build.

---

## 🎯 Exact Settings to Configure

### **In Railway Dashboard:**

1. Go to your service: `infinityforaccessories-production`
2. Click **Settings** tab
3. Configure these settings:

#### **Build Command**
```bash
cd server && npm ci && npm run build
```
**IMPORTANT**: Do NOT use `--only=production` or `--omit=dev`

#### **Start Command**
```bash
cd server && npm start
```

#### **Root Directory**
Leave **empty** or set to `.`

#### **Healthcheck Path** (optional)
```
/api/health
```

---

## 📦 Required Environment Variables

Add these in **Variables** section:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | `mongodb+srv://abomido1012014:me01098456961@learn-mongo-db.ygqwqya.mongodb.net/infinity?retryWrites=true&w=majority` |
| `JWT_SECRET` | `a7f3b9c2d5e8f1a4b6c9d2e5f8a3b6c9d2e5f8a3b6c9d2e5f8a3b6c` |
| `FRONTEND_URL` | `https://infinityforaccessories.vercel.app` |

---

## 🔐 MongoDB Atlas Setup

1. Go to https://cloud.mongodb.com
2. Select your cluster → **Network Access**
3. Click **Add IP Address**
4. Enter `0.0.0.0/0` (allows from anywhere)
5. Click **Confirm**
6. Wait 30 seconds

---

## 🚀 Deploy Steps

1. ✅ Update Railway settings as above
2. ✅ Set environment variables
3. ✅ Whitelist IPs in MongoDB Atlas
4. Click **Deploy** button in Railway
5. Wait 2-5 minutes
6. Check **Logs** for: `🚀 Server running on port`

---

## 🧪 Test After Deploy

Test the health endpoint:
```
https://infinityforaccessories-production.up.railway.app/api/health
```

Should return:
```json
{
  "status": "ok",
  "timestamp": "2025-03-28T..."
}
```

---

## 📋 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| App appears then disappears | DevDependencies not installed - use `npm ci` not `npm ci --only=production` |
| MongoDB connection error | Check IP whitelist (0.0.0.0/0) and URI format |
| Build fails with TypeScript errors | Ensure `npm ci` (not `npm ci --only=production`) |
| Port not binding | Railway auto-sets PORT - don't set it manually |

---

## 🔍 View Logs

Railway → your service → **Logs**
- Look for ❌ errors (red)
- Success shows: `🚀 Server running on port <number>`

---

## ✅ Verification Checklist

- [ ] Build command: `cd server && npm ci && npm run build`
- [ ] Start command: `cd server && npm start`
- [ ] Root directory: empty or `.`
- [ ] All 4 env vars set
- [ ] MongoDB Atlas whitelist: 0.0.0.0/0
- [ ] Redeployed after changes
- [ ] Health endpoint returns `{"status":"ok"}`

---

**After configuring correctly, your app will stay running!** 🎉
