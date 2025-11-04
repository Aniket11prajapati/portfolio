# 🚀 Deployment Guide

This guide will help you deploy your portfolio to GitHub and make it live on the web.

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Name your repository (e.g., `aniket-prajapati-portfolio` or `my-portfolio`)
4. Choose **Public** (for free hosting) or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

## Step 2: Push Code to GitHub

After creating the repository, GitHub will show you commands. Run these in your terminal:

```bash
# Add your GitHub repository as remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/aniketprajapati/my-portfolio.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel (Recommended - Free & Easy)

### Option A: Vercel (Fastest & Best for React)

1. Go to [Vercel](https://vercel.com) and sign up/login with GitHub
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. **Environment Variables**: Add your EmailJS credentials:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
6. Click **"Deploy"**
7. Your site will be live at `https://your-project-name.vercel.app`

### Option B: Netlify

1. Go to [Netlify](https://netlify.com) and sign up/login with GitHub
2. Click **"Add new site"** → **"Import an existing project"**
3. Select your GitHub repository
4. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. **Environment Variables**: Add your EmailJS credentials (same as above)
6. Click **"Deploy site"**
7. Your site will be live at `https://random-name.netlify.app`

### Option C: GitHub Pages

1. Install GitHub Pages plugin:
```bash
npm install --save-dev gh-pages
```

2. Update `package.json`:
```json
{
  "scripts": {
    "build": "vite build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME"
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/YOUR_REPO_NAME/',
  plugins: [react()],
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages:
   - Go to repository → Settings → Pages
   - Source: `gh-pages` branch
   - Your site will be at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

## Step 4: Update Environment Variables

After deployment, make sure to add your environment variables in your hosting platform:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## Step 5: Custom Domain (Optional)

Both Vercel and Netlify support free custom domains:

1. Buy a domain (e.g., from Namecheap, GoDaddy)
2. In your hosting platform, go to Domain settings
3. Add your custom domain
4. Follow DNS configuration instructions

## 🔄 Updating Your Portfolio

After making changes:

```bash
# Stage changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push origin main
```

Vercel/Netlify will automatically deploy your updates!

## 📝 Important Notes

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Add environment variables** in your hosting platform's dashboard
3. **Test locally** before deploying: `npm run build && npm run preview`
4. **Profile picture & resume**: Make sure they're in the correct folders before deploying

## 🆘 Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Run `npm install` locally to ensure everything works
- Check build logs in your hosting platform

### Environment Variables Not Working
- Make sure variables start with `VITE_` prefix
- Restart deployment after adding variables
- Check that variables are set correctly in hosting dashboard

### 404 Errors (GitHub Pages)
- Make sure `base` is set correctly in `vite.config.js`
- Check that you're using `gh-pages` branch
- Ensure `homepage` in `package.json` matches your repository path

---

**Need Help?** Check the main README.md or hosting platform documentation.

