# Deployment Guide for Village Pro

This guide will help you deploy your Village Pro application online for sharing.

## 🚀 Quick Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend) - **RECOMMENDED**
- ✅ Free tier available
- ✅ Easy to set up
- ✅ Automatic deployments from GitHub
- ✅ Built-in PostgreSQL on Render

### Option 2: Railway (Full Stack)
- ✅ Simple one-click deployment
- ✅ Integrated database
- ⚠️ Limited free tier

### Option 3: Fly.io (Full Stack)
- ✅ Good performance
- ⚠️ Requires credit card

---

## 📋 Pre-Deployment Checklist

- [ ] Code is working locally
- [ ] Environment variables are configured
- [ ] Database is set up and seeded
- [ ] Git repository is initialized
- [ ] GitHub repository is created

---

## 🎯 Recommended: Vercel + Render Deployment

### Step 1: Prepare Your Code

Your code is already prepared with:
- ✅ API configuration using environment variables
- ✅ CORS settings for production
- ✅ Build scripts
- ✅ Health check endpoint

### Step 2: Push to GitHub

1. **Initialize Git** (if not already done):
```bash
cd /home/sonobk/Documents/Web\ Development/village-pro
git init
git add .
git commit -m "Initial commit - ready for deployment"
```

2. **Create a GitHub repository**:
   - Go to https://github.com/new
   - Name it `village-pro`
   - Don't initialize with README (you already have one)
   - Click "Create repository"

3. **Push your code**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/village-pro.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy Backend to Render

1. **Sign up/Login to Render**:
   - Go to https://render.com
   - Sign up with GitHub

2. **Create PostgreSQL Database**:
   - Click "New +" → "PostgreSQL"
   - Name: `village-pro-db`
   - Database: `village_pro`
   - User: `village_pro_user`
   - Region: Choose closest to you
   - Click "Create Database"
   - **Copy the "Internal Database URL"** - you'll need this!

3. **Deploy Backend Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `village-pro-backend`
     - **Root Directory**: `server`
     - **Environment**: `Node`
     - **Branch**: `main`
     - **Build Command**: `npm install && npm run build`
     - **Start Command**: `npm start`
     - **Instance Type**: Free

4. **Add Environment Variables**:
   Click "Advanced" → "Add Environment Variable":
   ```
   PORT=5000
   DATABASE_URL=<paste the Internal Database URL from step 2>
   JWT_SECRET=your_super_secret_key_change_this_to_something_random
   NODE_ENV=production
   FRONTEND_URL=https://village-pro.vercel.app
   ```
   (You'll update FRONTEND_URL after deploying frontend)

5. **Deploy**:
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - **Copy your backend URL** (e.g., `https://village-pro-backend.onrender.com`)

### Step 4: Deploy Frontend to Vercel

1. **Sign up/Login to Vercel**:
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Select your `village-pro` repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Vite (should auto-detect)
   - **Root Directory**: `./` (leave as is)
   - **Build Command**: `npm run build` (should auto-fill)
   - **Output Directory**: `dist` (should auto-fill)

4. **Add Environment Variable**:
   - Click "Environment Variables"
   - Add:
     ```
     Name: VITE_API_URL
     Value: https://village-pro-backend.onrender.com
     ```
     (Use your actual Render backend URL from Step 3)

5. **Deploy**:
   - Click "Deploy"
   - Wait for deployment (2-5 minutes)
   - **Copy your frontend URL** (e.g., `https://village-pro.vercel.app`)

### Step 5: Update Backend CORS

1. Go back to Render dashboard
2. Open your backend web service
3. Go to "Environment"
4. Update `FRONTEND_URL` to your actual Vercel URL
5. Save changes (this will trigger a redeploy)

### Step 6: Test Your Deployment! 🎉

1. Visit your Vercel URL
2. Try signing up as a farmer
3. Add some produce
4. Sign up as a buyer (use different email)
5. View the marketplace

---

## 🔧 Alternative: Railway Deployment

Railway is simpler but has a more limited free tier.

1. **Sign up at Railway**:
   - Go to https://railway.app
   - Sign up with GitHub

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `village-pro` repository

3. **Add PostgreSQL**:
   - Click "+ New"
   - Select "Database" → "PostgreSQL"
   - Railway will auto-configure DATABASE_URL

4. **Configure Backend Service**:
   - Click on your service
   - Go to "Settings"
   - Set Root Directory: `server`
   - Add environment variables:
     ```
     PORT=5000
     JWT_SECRET=your_secret_key
     NODE_ENV=production
     ```

5. **Configure Frontend Service**:
   - Add a new service for frontend
   - Set environment variable:
     ```
     VITE_API_URL=<your backend railway URL>
     ```

6. **Deploy**:
   - Railway will auto-deploy both services
   - Get your URLs from the dashboard

---

## 🐛 Troubleshooting

### CORS Errors
- Make sure `FRONTEND_URL` in backend matches your actual frontend URL
- Check that backend is running (visit `/health` endpoint)

### Database Connection Errors
- Verify `DATABASE_URL` is correct
- Check Render/Railway database logs
- Ensure database is running

### Build Failures
**Frontend:**
- Check build logs in Vercel
- Ensure all dependencies are in `package.json`
- Try building locally: `npm run build`

**Backend:**
- Check build logs in Render
- Ensure TypeScript compiles: `npm run build`
- Check that all imports are correct

### Environment Variables Not Working
- Make sure variable names are exact (case-sensitive)
- For frontend, variables must start with `VITE_`
- Redeploy after changing environment variables

### App Works Locally But Not in Production
- Check browser console for errors
- Check backend logs in Render/Railway
- Verify all environment variables are set
- Check that API URLs are correct

---

## 📱 Sharing Your App

Once deployed, you can share your app with:
- **Frontend URL**: `https://your-app.vercel.app`
- Users can sign up as farmers or buyers
- Farmers can add produce
- Buyers can browse the marketplace

---

## 🔐 Security Notes for Production

⚠️ **Before sharing widely, consider:**

1. **Password Hashing**: Currently passwords are stored in plain text
   - Add `bcrypt` for password hashing
   
2. **JWT Authentication**: Implement proper JWT tokens
   - Add token expiration
   - Implement refresh tokens

3. **Input Validation**: Add validation for all user inputs
   - Use libraries like `joi` or `zod`

4. **Rate Limiting**: Prevent abuse
   - Add `express-rate-limit`

5. **HTTPS**: Both Vercel and Render provide HTTPS by default ✅

6. **Environment Variables**: Never commit `.env` files ✅

---

## 📊 Monitoring Your App

### Vercel Dashboard
- View deployment logs
- Monitor performance
- See visitor analytics

### Render Dashboard
- View backend logs
- Monitor database usage
- Check service health

---

## 🔄 Updating Your App

After making changes:

1. **Commit and push to GitHub**:
```bash
git add .
git commit -m "Your update message"
git push
```

2. **Automatic Deployment**:
   - Vercel and Render will automatically deploy your changes
   - Watch the deployment logs to ensure success

---

## 💰 Cost Breakdown

### Free Tier Limits:

**Vercel (Frontend)**:
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Custom domains

**Render (Backend + Database)**:
- ✅ 750 hours/month (enough for 1 service)
- ✅ 90 days data retention
- ⚠️ Services sleep after 15 min of inactivity (first request takes ~30s)
- ✅ 1GB PostgreSQL storage

**Railway**:
- ✅ $5 free credit/month
- ⚠️ Limited after credit runs out

---

## 🎓 Next Steps

1. Deploy your app using the guide above
2. Test all functionality
3. Share with friends/users
4. Collect feedback
5. Iterate and improve!

Good luck with your deployment! 🚀
