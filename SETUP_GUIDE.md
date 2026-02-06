# AuraResume AI - Complete Setup Guide

## 🚀 Quick Start (5 minutes)

### Option 1: Clone from GitHub (if available)
```bash
git clone https://github.com/yourusername/auraresume-ai.git
cd auraresume-ai/frontend
npm install
npm run dev
```

### Option 2: Manual Setup from Scratch

#### Step 1: Create Project Directory
```bash
mkdir auraresume-ai
cd auraresume-ai
```

#### Step 2: Copy All Files
- Copy all files from the `frontend` folder to your local directory

#### Step 3: Install Dependencies
```bash
npm install
```

#### Step 4: Start Development Server
```bash
npm run dev
```

✅ Open `http://localhost:5173` in your browser!

---

## 📥 Download Instructions

### Method 1: Download as ZIP (If from GitHub)
1. Go to the GitHub repository
2. Click **Code** → **Download ZIP**
3. Extract the ZIP file
4. Open terminal in the `frontend` folder
5. Run `npm install && npm run dev`

### Method 2: Copy Individual Files
1. Create file structure as shown in `PROJECT_STRUCTURE.md`
2. Copy each file from the source to your project
3. Run `npm install` and `npm run dev`

### Method 3: Using Git (Recommended)
```bash
git clone https://github.com/yourusername/auraresume-ai.git
cd auraresume-ai/frontend
npm install
npm run dev
```

---

## ✅ System Requirements

- **Node.js**: 16.0 or higher
- **npm**: 8.0 or higher
- **OS**: Windows, macOS, or Linux

### Check Your Versions
```bash
node --version
npm --version
```

### Install Node.js
If you don't have it:
- **Windows/Mac/Linux**: https://nodejs.org/
- Download the LTS version
- Follow installation wizard

---

## 🎯 Complete Setup Walkthrough

### Step 1: Extract Files
- Extract downloaded files to a location (e.g., `C:\Users\YourName\Projects\auraresume-ai`)

### Step 2: Open Terminal
Navigate to the project directory:
```bash
cd path/to/auraresume-ai/frontend
```

### Step 3: Install Dependencies (5-10 minutes)
```bash
npm install
```

Wait for all packages to be downloaded. You should see:
```
added XYZ packages in Xmin
```

### Step 4: Start Development Server
```bash
npm run dev
```

You should see:
```
VITE v4.4.5 ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 5: View in Browser
- Click the link or open: `http://localhost:5173`
- The application will load automatically

---

## 🔧 Available Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Format code (optional)
npm run format
```

---

## 📂 Complete File Structure to Create

```
auraresume-ai/
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ResumeAnalysisResult.jsx
    │   │   └── FAQSection.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── ResumeTemplates.jsx
    │   │   ├── CoverLetter.jsx
    │   │   ├── Pricing.jsx
    │   │   ├── Blog.jsx
    │   │   ├── Organizations.jsx
    │   │   └── Auth.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .gitignore
    └── README.md
```

---

## 🐛 Troubleshooting

### Problem: `npm: command not found`
**Solution**: Install Node.js from https://nodejs.org/

### Problem: Port 5173 already in use
**Solution**: 
```bash
npm run dev -- --port 3000
```

### Problem: Cannot find module
**Solution**: 
```bash
npm install
```

### Problem: CSS not loading
**Solution**: 
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server (Ctrl+C, then `npm run dev`)

### Problem: Changes not reflecting
**Solution**:
- Save the file (Ctrl+S)
- Hard refresh browser (Ctrl+Shift+R)
- Restart dev server

---

## ✨ Features to Explore

After starting the dev server, test these features:

### 🏠 Home Page (`/`)
1. Upload a resume (try drag & drop)
2. Fill job targeting details
3. Click "Analyze Resume" to see mock results
4. Check skills match statistics
5. Expand missing/suggested skills

### 📄 Resume Templates (`/resume`)
1. Browse different template designs
2. Filter by category
3. Click "Preview" to see template modal
4. Click "Use" to select template

### ✉️ Cover Letter (`/cover-letter`)
1. Fill in job details
2. Click "Generate Cover Letter"
3. See AI-generated letter
4. Copy or download the letter

### 💰 Pricing (`/pricing`)
1. View all 3 plans
2. Toggle between monthly/yearly
3. See feature comparisons

### 📝 Blog (`/blog`)
1. Scroll through articles
2. Click articles to read more
3. Subscribe to newsletter

### 🏢 Organizations (`/organizations`)
1. View enterprise features
2. See benefits for companies
3. Contact sales button

### 🔐 Auth (`/auth`)
1. Switch between login/signup
2. Test form validation
3. Try social auth buttons

---

## 🎨 Customization

### Change App Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#6366f1',    // Change primary color
  secondary: '#8b5cf6',  // Change secondary color
  dark: '#0f172a',       // Change dark background
}
```

### Change Website Title
Edit `index.html`:
```html
<title>Your App Name - Tagline</title>
```

### Change Logo
Replace the logo icon in `Navbar.jsx`:
```javascript
<span className="font-bold text-xl">Your Logo Here</span>
```

---

## 📦 Deployment

### Deploy to Vercel (Easiest)
1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Select your GitHub repo
5. Click Deploy

### Deploy to Netlify
1. Build: `npm run build`
2. Go to https://netlify.com
3. Drag & drop the `dist` folder

### Deploy to GitHub Pages
```bash
npm run build
# Follow GitHub Pages setup with 'dist' folder
```

---

## 📚 Learning Path

If you're new to these technologies:

1. **React**: Learn JSX, hooks, components
2. **Tailwind CSS**: Understand utility classes
3. **Framer Motion**: Master animations
4. **React Router**: Understand navigation

Recommended resources:
- React: https://react.dev/learn
- Tailwind: https://tailwindcss.com/docs
- Framer: https://www.framer.com/motion/

---

## 🎁 Next Steps

After getting the app running:

1. **Explore the Code**: Read through each component
2. **Customize Design**: Change colors and fonts
3. **Add Content**: Replace dummy content with real data
4. **Connect Backend**: (Optional) Add API integration
5. **Deploy**: Share with others

---

## 💬 Support & FAQs

**Q: Can I deploy this for free?**
A: Yes! Use Vercel, Netlify, or GitHub Pages (all have free tiers)

**Q: Can I modify the design?**
A: Yes! All code is editable. Customize as needed.

**Q: Do I need a backend?**
A: No, this is frontend-only. But you can add backend later.

**Q: Can I use this commercially?**
A: Yes, it's open for both personal and commercial use.

---

## 🎉 You're All Set!

1. ✅ Files downloaded
2. ✅ Dependencies installed
3. ✅ Dev server running
4. ✅ Application loaded

**Now start exploring and building awesome features!** 🚀

---

**Questions?** Check the code comments or README.md for help!
