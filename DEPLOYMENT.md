# 🚀 Deployment Guide for NOC Dashboard

This guide will walk you through deploying your NOC Dashboard to GitHub and various hosting platforms.

## 📋 Prerequisites

- Git installed on your computer
- GitHub account
- Node.js 16+ and npm installed

---

## 🔧 Step 1: Setup Your Local Project

### 1.1 Create Project Structure

Create a new folder and organize your files:

```
noc-dashboard/
├── public/
│   └── index.html          (rename public-index.html to this)
├── src/
│   ├── noc-dashboard.jsx
│   ├── App.js
│   ├── index.js
│   └── index.css
├── .gitignore
├── package.json
├── README.md
└── Dockerfile
```

### 1.2 Move Files to Correct Locations

```bash
# Create directories
mkdir -p noc-dashboard/src noc-dashboard/public

# Move source files
mv noc-dashboard.jsx noc-dashboard/src/
mv App.js noc-dashboard/src/
mv index.js noc-dashboard/src/
mv index.css noc-dashboard/src/

# Move public file (rename it)
mv public-index.html noc-dashboard/public/index.html

# Move config files
mv package.json noc-dashboard/
mv .gitignore noc-dashboard/
mv README.md noc-dashboard/
mv Dockerfile noc-dashboard/
mv .env.example noc-dashboard/
```

### 1.3 Install Dependencies

```bash
cd noc-dashboard
npm install
```

### 1.4 Test Locally

```bash
npm start
```

Visit `http://localhost:3000` - your dashboard should be running!

---

## 📤 Step 2: Push to GitHub

### 2.1 Initialize Git Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: NOC Dashboard v1.0"
```

### 2.2 Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Fill in details:
   - **Repository name**: `noc-dashboard`
   - **Description**: "Professional Network Operations Center Dashboard"
   - **Visibility**: Public or Private
   - **DO NOT** initialize with README (we already have one)
4. Click **"Create repository"**

### 2.3 Connect and Push

```bash
# Add remote repository (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/noc-dashboard.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

🎉 **Your code is now on GitHub!**

---

## 🌐 Step 3: Deploy to GitHub Pages

### 3.1 Update package.json

Open `package.json` and update the `homepage` field:

```json
{
  "homepage": "https://YOUR-USERNAME.github.io/noc-dashboard"
}
```

### 3.2 Install gh-pages

```bash
npm install --save-dev gh-pages
```

### 3.3 Deploy

```bash
npm run deploy
```

This will:
1. Build your project
2. Create a `gh-pages` branch
3. Push the build to that branch

### 3.4 Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"**
3. Scroll to **"Pages"** in the left sidebar
4. Under **"Source"**, select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **"Save"**

### 3.5 Wait and Access

- Wait 2-5 minutes for deployment
- Your site will be live at: `https://YOUR-USERNAME.github.io/noc-dashboard`

---

## ⚡ Step 4: Deploy to Vercel (Alternative - Faster)

Vercel offers instant deployments and automatic HTTPS.

### 4.1 Using Vercel Website

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click **"Add New Project"**
4. Select your `noc-dashboard` repository
5. Click **"Deploy"**

Done! Your site will be live at `https://noc-dashboard-xxx.vercel.app`

### 4.2 Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# For production
vercel --prod
```

---

## 🔷 Step 5: Deploy to Netlify (Alternative)

### 5.1 Using Netlify Website

1. Go to [netlify.com](https://netlify.com)
2. Sign up/login
3. Click **"Add new site"** → **"Import an existing project"**
4. Select GitHub and authorize
5. Choose your `noc-dashboard` repository
6. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
7. Click **"Deploy site"**

### 5.2 Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build your project
npm run build

# Deploy
netlify deploy --prod
```

---

## 🐳 Step 6: Deploy with Docker

### 6.1 Build Docker Image

```bash
docker build -t noc-dashboard .
```

### 6.2 Run Container Locally

```bash
docker run -p 8080:80 noc-dashboard
```

Access at: `http://localhost:8080`

### 6.3 Push to Docker Hub

```bash
# Login to Docker Hub
docker login

# Tag image
docker tag noc-dashboard YOUR-DOCKERHUB-USERNAME/noc-dashboard:latest

# Push
docker push YOUR-DOCKERHUB-USERNAME/noc-dashboard:latest
```

### 6.4 Deploy to Cloud Platforms

**AWS ECS / Fargate**
```bash
# Install AWS CLI and configure
aws configure

# Push to ECR and deploy (see AWS documentation)
```

**Google Cloud Run**
```bash
# Build and deploy
gcloud run deploy noc-dashboard --source .
```

**Azure Container Instances**
```bash
az container create --resource-group myResourceGroup \
  --name noc-dashboard \
  --image YOUR-DOCKERHUB-USERNAME/noc-dashboard:latest \
  --dns-name-label noc-dashboard \
  --ports 80
```

---

## 🔄 Updating Your Deployment

### For GitHub Pages

```bash
# Make your changes
git add .
git commit -m "Update: description of changes"
git push origin main

# Redeploy
npm run deploy
```

### For Vercel

```bash
# Just push to GitHub - Vercel auto-deploys!
git add .
git commit -m "Update: description of changes"
git push origin main
```

### For Netlify

Same as Vercel - just push to GitHub!

---

## 🔐 Environment Variables in Production

### GitHub Pages
- Not supported (use build-time variables only)

### Vercel
1. Go to your project settings
2. Navigate to **"Environment Variables"**
3. Add your variables:
   - `REACT_APP_API_URL`
   - `REACT_APP_WS_URL`
   etc.

### Netlify
1. Site settings → **"Build & deploy"** → **"Environment"**
2. Add variables
3. Redeploy

---

## 🛠️ Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### GitHub Pages Shows 404

- Check that `homepage` in `package.json` is correct
- Ensure `gh-pages` branch exists
- Wait 5-10 minutes after deployment

### Blank Page After Deployment

1. Check browser console for errors
2. Verify all files are in `src/` folder
3. Ensure `public/index.html` exists
4. Check `homepage` path in `package.json`

### API Calls Not Working

- Enable CORS on your backend
- Use HTTPS URLs in production
- Check environment variables are set

---

## 📊 Monitoring Your Deployment

### Check Build Status

**GitHub Actions** (if enabled):
- Go to repository → **"Actions"** tab

**Vercel**:
- Dashboard shows build logs and status

**Netlify**:
- Deploys section shows all deployments

### Analytics

Add Google Analytics or Vercel Analytics:

```jsx
// In public/index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

---

## 🎯 Custom Domain Setup

### GitHub Pages

1. Buy domain from Namecheap, GoDaddy, etc.
2. Add CNAME file to `public/` folder:
   ```
   yourdomain.com
   ```
3. Configure DNS:
   - Add CNAME record: `www` → `YOUR-USERNAME.github.io`
   - Add A records: `@` → GitHub IPs (see GitHub docs)
4. Enable HTTPS in repository settings

### Vercel / Netlify

1. Go to domain settings
2. Add custom domain
3. Follow DNS configuration instructions
4. Automatic HTTPS included!

---

## 🚀 Quick Reference

| Platform | Command | URL Pattern |
|----------|---------|-------------|
| GitHub Pages | `npm run deploy` | `username.github.io/repo-name` |
| Vercel | `vercel --prod` | `project-name.vercel.app` |
| Netlify | `netlify deploy --prod` | `project-name.netlify.app` |
| Docker | `docker run -p 80:80 image` | `localhost` or `server-ip` |

---

## 📚 Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Docker Documentation](https://docs.docker.com)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

---

## ✅ Deployment Checklist

- [ ] Project builds successfully locally (`npm run build`)
- [ ] All files are in correct directory structure
- [ ] `.gitignore` excludes `node_modules` and `build`
- [ ] `package.json` has correct homepage URL
- [ ] Code pushed to GitHub
- [ ] Deployment platform configured
- [ ] Environment variables set (if needed)
- [ ] Custom domain configured (optional)
- [ ] HTTPS enabled
- [ ] Site is accessible and functional

---

**Need Help?** Open an issue on GitHub or check the troubleshooting section above.

**Happy Deploying! 🎉**
