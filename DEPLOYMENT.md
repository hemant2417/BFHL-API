# 🚀 Deployment Guide

## Quick Overview

Your BFHL API can be deployed to various platforms. Here are the most popular options:

---

## 1. Render (Recommended - Easiest)

**Why Render?**
- Free tier available
- Automatic HTTPS
- Easy environment variable management
- Auto-deploys from GitHub

**Steps:**

1. **Push code to GitHub** (if not already):
   ```bash
   cd express-bfhl-api
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Render:**
   - Go to [render.com](https://render.com) and sign up
   - Click **"New +"** → **"Web Service"**
   - Connect your GitHub account
   - Select your repository
   - Configure:
     - **Name**: bfhl-api (or anything you like)
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
   - Click **"Advanced"** and add environment variables:
     - `OFFICIAL_EMAIL`: your.email@example.com
     - `GEMINI_API_KEY`: your_actual_api_key
   - Click **"Create Web Service"**

3. **Your API will be live at:**
   ```
   https://bfhl-api.onrender.com
   ```

---

## 2. Railway

**Why Railway?**
- Very simple setup
- Free $5 credit monthly
- Great developer experience

**Steps:**

1. **Push code to GitHub** (same as above)

2. **Deploy on Railway:**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub
   - Click **"New Project"** → **"Deploy from GitHub repo"**
   - Select your repository
   - Railway will auto-detect it's a Node.js app
   - Go to **Variables** tab and add:
     - `OFFICIAL_EMAIL`
     - `GEMINI_API_KEY`
   - Click **"Deploy"**

3. **Get your URL:**
   - Go to **Settings** → **Generate Domain**
   - Your API will be at: `https://your-app.up.railway.app`

---

## 3. Vercel

**Why Vercel?**
- Extremely fast deployment
- Generous free tier
- Great for serverless

**Note**: Vercel treats each route as serverless function. Need slight modification.

**Steps:**

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd express-bfhl-api
   vercel
   ```

3. **Set environment variables:**
   ```bash
   vercel env add OFFICIAL_EMAIL
   vercel env add GEMINI_API_KEY
   ```

4. **Production deployment:**
   ```bash
   vercel --prod
   ```

---

## 4. Heroku

**Why Heroku?**
- Well-established platform
- Easy scaling options

**Steps:**

1. **Install Heroku CLI:**
   ```bash
   brew tap heroku/brew && brew install heroku
   ```

2. **Login and create app:**
   ```bash
   heroku login
   heroku create bfhl-api
   ```

3. **Set environment variables:**
   ```bash
   heroku config:set OFFICIAL_EMAIL=your.email@example.com
   heroku config:set GEMINI_API_KEY=your_api_key
   ```

4. **Deploy:**
   ```bash
   git push heroku main
   ```

5. **Your API will be at:**
   ```
   https://bfhl-api.herokuapp.com
   ```

---

## 5. DigitalOcean App Platform

**Why DigitalOcean?**
- More control
- Good pricing
- Professional infrastructure

**Steps:**

1. **Push code to GitHub**

2. **Deploy on DigitalOcean:**
   - Go to [digitalocean.com/products/app-platform](https://www.digitalocean.com/products/app-platform)
   - Click **"Create App"**
   - Connect GitHub and select repository
   - DigitalOcean auto-detects settings
   - Add environment variables in the console
   - Click **"Deploy"**

---

## Testing Your Deployed API

Once deployed, test with curl:

```bash
# Replace with your actual deployed URL
export API_URL=https://your-app.onrender.com

# Test health
curl $API_URL/health

# Test Fibonacci
curl -X POST $API_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'

# Test Prime
curl -X POST $API_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'
```

---

## Important Security Notes

1. **Never commit `.env` file** to GitHub
   - It's already in `.gitignore`
   - Always set environment variables in the platform dashboard

2. **Keep API keys secure**
   - Use platform's environment variable features
   - Rotate keys if compromised

3. **Monitor usage**
   - Check Gemini API quota regularly
   - Set up alerts for unusual traffic

---

## Recommended Choice

**For this project, use Render:**
- ✅ Free tier
- ✅ Easiest setup
- ✅ Auto-deploys from GitHub
- ✅ Built-in HTTPS
- ✅ Good for testing and production

---

## Getting Help

If deployment fails:
1. Check platform logs
2. Verify environment variables are set
3. Ensure `package.json` has correct start script
4. Test locally first with `npm start`

Happy deploying! 🚀
