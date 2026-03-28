# Deploy Infinity E-Commerce Platform (Free Tier)

This guide covers deploying both frontend and backend for free.

## 🗂️ Architecture

- **Frontend**: React + Vite → Deploy to **Vercel** (free)
- **Backend**: Node.js + Express → Deploy to **Render** (free)
- **Database**: MongoDB Atlas (free tier, 512MB)

---

## 📦 Prerequisites

1. GitHub account
2. MongoDB Atlas account (free)
3. Vercel account (free, integrates with GitHub)
4. Render account (free, integrates with GitHub)

---

## 🗄️ Step 1: Set Up MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Create a **free tier** cluster (M0 Sandbox)
3. Create a database user (note down username & password)
4. Enable **IP Whitelist**: Add `0.0.0.0/0` (allow all) OR add specific IPs
5. Get **Connection String**:
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/infinity?retryWrites=true&w=majority
   ```
6. Create `infinity` database (will be auto-created on first connection)

---

## 🌐 Step 2: Deploy Backend to Render

1. Sign up at https://render.com (GitHub integration)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `infinity-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install --prefix server && npm run build --prefix server`
   - **Start Command**: `npm start --prefix server`
   - **Plan**: Free (512 MB RAM, sleeps after 15 min inactive)
5. **Environment Variables** (add these):

| Key | Value |
|-----|-------|
| `PORT` | `5000` |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | *Your MongoDB Atlas connection string* |
| `JWT_SECRET` | *Generate a strong random string (min 32 chars)* |
| `FRONTEND_URL` | `https://your-frontend.vercel.app` |

6. Click **Create Web Service**
7. Wait for deployment (~5-10 min)
8. Copy the backend URL: `https://infinity-backend.onrender.com`

---

## 🎨 Step 3: Deploy Frontend to Vercel

1. Sign up at https://vercel.com (GitHub integration)
2. Click **New Project**
3. Import your GitHub repository
4. Configure:
   - **Root Directory**: leave empty (project root)
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. **Environment Variables**:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://infinity-backend.onrender.com` |

6. Click **Deploy**
7. Wait for deployment (~2-5 min)
8. Copy the frontend URL: `https://infinity-project.vercel.app`

---

## 🔗 Step 4: Update Backend CORS

After getting your Vercel frontend URL, update the backend CORS configuration in `server/src/server.ts`:

```typescript
app.use(
  cors({
    origin: [process.env.FRONTEND_URL || 'http://localhost:5173'],
    credentials: true,
  })
);
```

Then redeploy the backend on Render.

---

## 🧪 Step 5: Test Production Deployment

1. Visit your Vercel frontend URL
2. Try registering a new user
3. Test adding products to cart
4. Create an order (if you have products in database)

---

## ⚠️ Important Notes

### Free Tier Limitations

**Render (Backend)**:
- Sleeps after 15 minutes of inactivity
- First request after sleep will be slow (cold start ~30s)
- 512 MB RAM
- Free monthly hours: 750 hours (enough for continuous uptime)

**Vercel (Frontend)**:
- No sleep, always on
- 100GB bandwidth/month
- Serverless functions (not needed here)

**MongoDB Atlas**:
- 512MB storage
- 100GB transfer/month
- Shared cluster (lower performance)

### Admin Account

To create an admin user, connect to your MongoDB Atlas cluster and run:

```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Or use the `server/src/create-admin.ts` script locally with your production DB.

---

## 🔄 Updating Your App

1. **Push to GitHub** → Automatic deployments:
   - Vercel & Render will auto-deploy on `git push`
2. **Environment variables changes**:
   - Update in Render/Vercel dashboards → manual redeploy

---

## 🐛 Troubleshooting

**Backend not connecting to DB**:
- Check `MONGDB_URI` format
- Ensure IP whitelist includes all (0.0.0.0/0) or Render's IPs
- Test connection in MongoDB Atlas "Connect" tab

**Frontend API calls failing**:
- Check `VITE_API_URL` includes full backend URL (no trailing slash)
- Browser DevTools → Network tab for CORS errors
- Verify backend is running on Render

**Free tier sleeping**:
- Normal behavior. First request wakes it up.
- Use a monitoring service (UptimeRobot) to ping every 12 minutes to keep awake (not recommended for long-term)

---

## 📞 Support

- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas: https://www.mongodb.com/docs/atlas

---

**Your app is now live for free! 🎉**
