# 🚀 Quick Deployment Reference

## Environment Variables Needed

### Backend (Render)
```
PORT=5000
DATABASE_URL=<from Render PostgreSQL>
JWT_SECRET=<random secret key>
NODE_ENV=production
FRONTEND_URL=<your Vercel URL>
```

### Frontend (Vercel)
```
VITE_API_URL=<your Render backend URL>
```

## Deployment Commands

### Build Frontend
```bash
npm run build
```

### Build Backend
```bash
cd server
npm run build
```

## Important URLs

### Render
- Dashboard: https://dashboard.render.com
- Create PostgreSQL: New + → PostgreSQL
- Create Web Service: New + → Web Service

### Vercel
- Dashboard: https://vercel.com/dashboard
- Deploy: Add New → Project

## Deployment Settings

### Render Backend
- Root Directory: `server`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`

### Vercel Frontend
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

## Testing Checklist

After deployment:
- [ ] Visit frontend URL
- [ ] Check /health endpoint on backend
- [ ] Sign up as farmer
- [ ] Add a product
- [ ] Sign up as buyer
- [ ] View marketplace
- [ ] Check browser console for errors
- [ ] Check backend logs in Render

## Common Issues

1. **CORS Error**: Update FRONTEND_URL in Render
2. **Can't connect to backend**: Check VITE_API_URL in Vercel
3. **Database error**: Verify DATABASE_URL in Render
4. **Build fails**: Check logs and ensure all dependencies are installed

## Quick Links

- [Full Deployment Guide](./DEPLOYMENT.md)
- [Deployment Workflow](./.agent/workflows/deploy.md)
