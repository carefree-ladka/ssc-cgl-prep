# Deployment Guide - SSC CGL Prep

## 🚀 GitHub Pages Deployment

This site is configured to automatically deploy to GitHub Pages using GitHub Actions.

### Live URL
**https://carefree-ladka.github.io/ssc-cgl-prep/**

---

## ✅ Setup Checklist (One-Time Setup)

### 1. Enable GitHub Pages
- Go to: https://github.com/carefree-ladka/ssc-cgl-prep/settings/pages
- Under **"Build and deployment"**:
  - Set **Source** to: `GitHub Actions` (NOT "Deploy from a branch")
  - Save if prompted

### 2. Verify Workflow Permissions
- Go to: https://github.com/carefree-ladka/ssc-cgl-prep/settings/actions
- Under **"Workflow permissions"**:
  - Ensure "Read and write permissions" is selected
  - Or at minimum, ensure "Allow GitHub Actions to create and approve pull requests" is checked

### 3. Check Actions Tab
- Go to: https://github.com/carefree-ladka/ssc-cgl-prep/actions
- You should see "Deploy to GitHub Pages" workflow running
- Wait for the green checkmark ✅ (takes ~2-5 minutes)

---

## 🔄 Automatic Deployment

Every push to the `master` branch automatically triggers a deployment:

1. Code is pushed to `master`
2. GitHub Actions runs the workflow
3. Site is built with `npm run build`
4. Built files are deployed to GitHub Pages
5. Site is live at the URL above

---

## 🛠️ Manual Deployment

If you need to manually trigger a deployment:

1. Go to: https://github.com/carefree-ladka/ssc-cgl-prep/actions
2. Click on "Deploy to GitHub Pages" workflow
3. Click "Run workflow" button (top right)
4. Select `master` branch
5. Click green "Run workflow" button

---

## 📦 Build Locally

To test the production build locally:

```bash
# Build the site
npm run build

# Serve the built site
npm run serve
```

The site will be available at `http://localhost:3000/ssc-cgl-prep/`

---

## 🔧 Configuration

The deployment configuration is in:
- **docusaurus.config.ts**: Site URL and base path
- **.github/workflows/deploy.yml**: GitHub Actions workflow

### Current Configuration:
```typescript
url: 'https://carefree-ladka.github.io',
baseUrl: '/ssc-cgl-prep/',
organizationName: 'carefree-ladka',
projectName: 'ssc-cgl-prep',
```

---

## 🐛 Troubleshooting

### Workflow Fails
1. Check the Actions tab for error logs
2. Verify all dependencies in package.json
3. Ensure `npm run build` works locally
4. Check workflow permissions in repository settings

### 404 Error on Deployed Site
1. Wait 2-3 minutes for DNS propagation
2. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
3. Verify baseUrl is correct: `/ssc-cgl-prep/`
4. Check that GitHub Pages source is set to "GitHub Actions"

### Build Errors
1. Run `npm run build` locally first
2. Fix any broken links or MDX syntax errors
3. Check console for specific error messages
4. Verify all roadmap TOC links are correct

### CSS/Dark Theme Issues
1. Clear browser cache completely
2. Check that CSS files are in `src/pages/` and `src/components/`
3. Verify build includes all CSS files

---

## 📝 Deployment History

You can view all deployments at:
https://github.com/carefree-ladka/ssc-cgl-prep/deployments

---

## 🎯 Next Steps After First Deployment

1. ✅ Verify site loads at the live URL
2. ✅ Test all navigation links
3. ✅ Verify dark theme is applied
4. ✅ Check all roadmap TOC links work
5. ✅ Test on mobile devices
6. ✅ Verify math formulas render correctly (KaTeX)
7. ✅ Check admonitions (:::warning, :::info, etc.) display properly

---

## 📊 Monitoring

- **Actions Status**: https://github.com/carefree-ladka/ssc-cgl-prep/actions
- **Pages Settings**: https://github.com/carefree-ladka/ssc-cgl-prep/settings/pages
- **Live Site**: https://carefree-ladka.github.io/ssc-cgl-prep/

---

## 🔐 Repository Requirements

- Repository must be **public** (or you need GitHub Pro for private)
- GitHub Actions must be enabled
- GitHub Pages must be enabled with "GitHub Actions" as source

---

**Last Updated**: December 2024
