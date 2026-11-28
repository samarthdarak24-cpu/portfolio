# 📦 Deployment Instructions: GitHub Pages

## 🛠️ Prerequisites
- Git installed
- GitHub account
- GitHub repo already created: `samarthdarak24-cpu/samarthdarak24-cpu`

## 📋 Step 1: Initialize Git (run once)

```powershell
cd "C:\Users\darak\Downloads\portfolio"
git init
```

## 📋 Step 2: Connect to GitHub

```powershell
git remote add origin https://github.com/samarthdarak24-cpu/samarthdarak24-cpu.git
```

## 📋 Step 3: Push Source Code

```powershell
git add .
git commit -m "initial: portfolio source"
git branch -M main
git push -u origin main
```

## 📋 Step 4: Enable GitHub Pages

1. Go to: **https://github.com/samarthdarak24-cpu/samarthdarak24-cpu**
2. Click **Settings** (gear icon) → **Pages** (left menu)
3. **Source**: Select `main branch / (root)`
4. Click **Save**
5. Your site is now live at: `https://samarthdarak24-cpu.github.io`

## 📋 Step 5: Alternative (gh-pages branch)

If you prefer the `gh-pages` branch method:

```powershell
# Install gh-pages (already done)
npm install gh-pages --save-dev

# Build
npm run build

# Deploy to gh-pages branch
npx gh-pages -d dist
```

Then in GitHub Pages settings, select `gh-pages / /(root)` branch.

---

# 👤 GitHub Profile Customization (Like Atharv Nawal)

Follow these steps to customize your GitHub profile to match the reference style.

## 📦 Step 1: Create Profile Repository

1. Create a new repository named **exactly**: `samarthdarak24-cpu`
   - Owner: your GitHub user (`samarthdarak24-cpu`)
   - Repository name: `samarthdarak24-cpu` (same as username)
   - Make it **Public**
   - Don't initialize with README (we'll add our own)

2. This repo's `README.md` will automatically render at the top of your profile.

## 📄 Step 2: Add Profile README

Create `README.md` in that repo with this content:

```markdown
# Samarth Darak
**Software Engineer & Backend Developer**  
B.Tech Computer Engineering | VIT Pune | CGPA 8.8/10

🚀 **Open to internship & full-time opportunities**

## 📊 GitHub Stats
![GitHub Stats](https://github-readme-stats.vercel.app/api?username=samarthdarak24-cpu&show_icons=true&theme=dark)
![Top Langs](https://github-readme-stats.vercel.app/api/top-langs?username=samarthdarak24-cpu&layout=compact&theme=dark)

## 🛠️ Tech Stack
- **Languages:** Java, C++, Python, JavaScript, TypeScript
- **Frameworks:** Spring Boot, React, Next.js, Express.js
- **Tools:** Git, GitHub, Docker, MediaPipe, Three.js
- **AI/ML:** LLM APIs, Embeddings, pgvector, LangChain

## 📂 Highlighted Projects
- [JewelFit 3D](https://github.com/samarthdarak24-cpu/virtuall-jwellery-) - Virtual Jewelry Try-On
- [TrustDrive](https://github.com/samarthdarak24-cpu/we-duo) - Vehicle History Passport
- [Farmlink](https://github.com/samarthdarak24-cpu/Farmlink) - Farmer-to-Buyer Marketplace
- [DocuTrace](https://github.com/samarthdarak24-cpu/document-verification) - Document Verification

## 📫 Contact
- **Email:** daraksamarth00@gmail.com
- **LinkedIn:** https://linkedin.com/in/samarth-darak
- **Portfolio:** https://samarthdarak24-cpu.github.io

⭐️ **Feel free to explore my repositories!**
```

## 🎨 Step 3: Profile Personalization

Go to **Settings → Profile → Edit profile** and set:

| Field | Value |
|-------|-------|
| **Name** | Samarth Darak |
| **Bio/Description** | Building intelligent applications and scalable software solutions. Computer Engineering student at VIT Pune. CGPA 8.8/10. Open to opportunities. |
| **Location** | Pune, Maharashtra, India |
| **Website** | https://samarthdarak24-cpu.github.io |
| **Picture** | Add your photo (upload sam123.jpeg or a professional headshot) |

## 📌 Step 4: Pin Repositories

1. Go to your profile
2. Click **Customize your pins** 
3. Add 3-4 of your best repositories:
   - `virtuall-jwellery-` (JewelFit 3D)
   - `we-duo` (TrustDrive) 
   - `Farmlink`
   - `document-verification` (DocuTrace)
   - `Razorpay` (Razorpay Commerce)

## 🖼️ Step 5: Profile Background (Optional)

Atharv Nawal has a clean profile. For custom background:

1. Go to **Settings → Profile → Personalization → Change profile background**
2. Or use a third-party generator like `github-profile-background.vercel.app`
3. Or keep the default GitHub theme (looks clean and professional)

## 📈 Step 6: Verification

Your profile should now look like:
- ✅ Profile header with your name and bio
- ✅ Profile README rendered at top (the `samarthdarak24-cpu` repo README)
- ✅ Stats cards (GitHub stats, top languages)
- ✅ Pinned repositories section
- ✅ Website link in profile
- ✅ Contact info (email, LinkedIn)

---

# 🌐 Your Portfolio Site

After deployment, your portfolio will be available at:

```
https://samarthdarak24-cpu.github.io
```

**All sections included:**
- Hero with typed name & photo
- About, Stats, Build Areas
- Skills (7 categories), Projects (12 cards with filters)
- Research, Achievements, Leadership, Education
- Contact form with mailto: fallback
- Dark/light theme, custom cursor, scroll reveals
- Fully responsive (mobile + desktop)

---

# 🔄 Updating Your Portfolio

Whenever you want to update:

```powershell
# 1. Make changes to source files
# 2. Rebuild
npm run build
# 3. Commit and push
git add -A dist/
git commit -m "update: description"
git push origin main
# 4. GitHub Pages auto-updates (or run: npx gh-pages -d dist)
```

---

# ❓ Troubleshooting

**Problem: "Page not found" at `https://samarthdarak24-cpu.github.io`**
- Ensure you pushed to the `main` branch
- Ensure GitHub Pages settings source is set to `main branch / (root)`
- Wait 1-2 minutes for GitHub to propagate changes

**Problem: Profile README not showing**
- Ensure the repo is named exactly `samarthdarak24-cpu` (same as username)
- Ensure the repo is set to **Public**
- Wait a few minutes (GitHub CDN caching)

**Problem: 404 on portfolio routes**
- The site uses client-side routing (React Router)
- All routes should work fine at the root URL
- If issues, verify the `base: './'` in `vite.config.ts` is correct

---

# 📞 Need Help?

If you encounter any issues:
1. Check the `dist/` folder exists after `npm run build`
2. Ensure your GitHub repo is set to **Public**
3. Verify the GitHub Pages source setting in repo Settings → Pages
4. Contact: daraksamarth00@gmail.com

---
*Built with verified content from your resume and public GitHub profile. Deployment follows GitHub best practices.*