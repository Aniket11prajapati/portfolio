# 🚀 Quick Setup Guide - Push to GitHub

## Step 1: Create GitHub Repository

1. Go to: **https://github.com/new**
2. Repository name: `portfolio` (or any name you prefer)
3. Description (optional): "Aniket Prajapati - 3D Interactive Portfolio"
4. Choose **Public** (for free hosting)
5. **IMPORTANT**: Do NOT check "Add a README file", "Add .gitignore", or "Choose a license"
6. Click **"Create repository"**

## Step 2: Push Your Code

After creating the repository, run these commands in your terminal:

```bash
git remote remove origin
git remote add origin https://github.com/aniket11prajapati/portfolio.git
git branch -M main
git push -u origin main
```

**Note**: If you used a different repository name, replace `portfolio` with your repository name.

## Step 3: Deploy to Vercel (Make Website Live)

1. Go to: **https://vercel.com**
2. Sign up/Login with GitHub
3. Click **"Add New Project"**
4. Import repository: `aniket11prajapati/portfolio`
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (leave empty)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. **Environment Variables** - Click "Add" and add these:
   - `VITE_EMAILJS_SERVICE_ID` = (your service ID)
   - `VITE_EMAILJS_TEMPLATE_ID` = (your template ID)
   - `VITE_EMAILJS_PUBLIC_KEY` = (your public key)
7. Click **"Deploy"**
8. Your site will be live at: `https://portfolio-xxx.vercel.app`

## Alternative: Deploy to Netlify

1. Go to: **https://netlify.com**
2. Sign up/Login with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add environment variables (same as above)
7. Click **"Deploy site"**

---

**Your GitHub Repository URL**: `https://github.com/aniket11prajapati/portfolio`

