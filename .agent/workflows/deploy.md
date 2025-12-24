---
description: Deploy Village Pro to Vercel and Render
---

# Deploy Village Pro Application

This workflow will help you deploy the Village Pro application online using Vercel (frontend) and Render (backend + database).

## Prerequisites
- GitHub account
- Vercel account (free tier)
- Render account (free tier)

## Step 1: Prepare the Project

### 1.1 Create a production build script
Ensure your frontend has proper build configuration.

### 1.2 Update backend for production
The backend needs to be configured to accept requests from your deployed frontend.

## Step 2: Push to GitHub

// turbo
1. Initialize git repository (if not already done):
```bash
cd /home/sonobk/Documents/Web\ Development/village-pro
git init
```

// turbo
2. Create `.gitignore` if needed (should already exist)

// turbo
3. Add all files:
```bash
git add .
```

// turbo
4. Commit:
```bash
git commit -m "Initial commit for deployment"
```

5. Create a new repository on GitHub (do this manually at github.com)

6. Add remote and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/village-pro.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy Backend to Render

1. Go to [render.com](https://render.com) and sign in
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: village-pro-backend
   - **Root Directory**: server
   - **Environment**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `DATABASE_URL`: (will be auto-filled when you add PostgreSQL)
   - `JWT_SECRET`: your_super_secret_key_change_this
   - `PORT`: 5000
6. Click "Create Web Service"
7. Go to "New +" → "PostgreSQL"
8. Create a free PostgreSQL database
9. Copy the "Internal Database URL" and update the `DATABASE_URL` in your web service

## Step 4: Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: dist
5. Add environment variable:
   - `VITE_API_URL`: (your Render backend URL, e.g., https://village-pro-backend.onrender.com)
6. Click "Deploy"

## Step 5: Update CORS Settings

After deployment, update your backend CORS settings to allow requests from your Vercel domain.

## Alternative: Deploy Everything to Render

You can also deploy both frontend and backend to Render:

1. Deploy backend as described above
2. For frontend:
   - Create a new "Static Site" on Render
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`

## Alternative: Deploy to Railway

Railway offers a simpler full-stack deployment:

1. Go to [railway.app](https://railway.app)
2. Create a new project from GitHub
3. Add PostgreSQL database
4. Deploy both frontend and backend services
5. Configure environment variables

## Testing Your Deployment

1. Visit your frontend URL
2. Try signing up and logging in
3. Test adding products (as farmer)
4. Test viewing marketplace (as buyer)

## Troubleshooting

- **CORS errors**: Make sure your backend allows requests from your frontend domain
- **Database connection**: Verify DATABASE_URL is correct
- **Environment variables**: Check all env vars are set correctly
- **Build errors**: Check build logs in Vercel/Render dashboard
