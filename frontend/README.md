# AuraResume AI - Intelligent Resume Scanner & Job Matcher

A modern, AI-powered frontend web application for intelligent resume scanning and job matching. Built with React, Tailwind CSS, and Framer Motion.

## 🌟 Features

✅ **AI-Powered Resume Analysis**
- ATS score calculation
- Skill extraction and matching
- Missing skills identification
- Resume quality assessment

✅ **Professional UI/UX**
- Glassmorphism design
- Smooth animations with Framer Motion
- Fully responsive (mobile, tablet, desktop)
- Dark theme with gradient accents

✅ **Complete Feature Set**
- Resume templates (6+ designs)
- AI cover letter generator
- Pricing page with plans
- Blog & resources
- Organizations landing page
- Authentication pages (login/signup)
- FAQ section

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2
- **Styling**: Tailwind CSS 3.3
- **Animations**: Framer Motion 10
- **Routing**: React Router DOM 6
- **Build Tool**: Vite 4
- **Icons**: Lucide React
- **File Upload**: React Dropzone

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ and npm installed
- A code editor (VS Code recommended)

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

This will install all required packages:
- react and react-dom
- tailwindcss and postcss
- framer-motion
- react-dropzone
- react-countup
- lucide-react
- react-router-dom
- And more...

### Step 2: Start Development Server

```bash
npm run dev
```

The application will open in your browser at: `http://localhost:5173`

### Step 3: Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Footer.jsx          # Footer component
│   │   ├── ResumeAnalysisResult.jsx  # Analysis results display
│   │   └── FAQSection.jsx       # FAQ component
│   │
│   ├── pages/
│   │   ├── Home.jsx            # Home page with upload & analysis
│   │   ├── ResumeTemplates.jsx  # Resume templates showcase
│   │   ├── CoverLetter.jsx      # AI cover letter generator
│   │   ├── Pricing.jsx          # Pricing page
│   │   ├── Blog.jsx             # Blog & resources
│   │   ├── Organizations.jsx    # Organizations landing page
│   │   └── Auth.jsx             # Login/signup page
│   │
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
│
├── index.html                  # HTML template
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Dark Background**: Slate (#0f172a, #1e293b)
- **Light Text**: Slate (#f1f5f9)

### Components
- **Glassmorphism Cards**: Semi-transparent glass-like design
- **Gradient Buttons**: Primary and secondary button styles
- **Animations**: Smooth page transitions and component animations
- **Responsive Grid**: Adapts from mobile to desktop seamlessly

## 📄 Pages Overview

### 1. **Home Page** (`/`)
- Hero section with resume upload
- Side-by-side job targeting panel
- Resume analysis with mock AI results
- Features showcase
- FAQ section

### 2. **Resume Templates** (`/resume`)
- 6 different template designs
- Category filtering
- Template preview modal
- Download/use buttons

### 3. **Cover Letter** (`/cover-letter`)
- AI-powered generator
- Form inputs for job details
- Real-time preview
- Copy/download functionality

### 4. **Pricing** (`/pricing`)
- 3 subscription plans (Free, Pro, Premium)
- Monthly/yearly billing toggle
- Feature comparison
- PayPal payment integration ready

### 5. **Blog** (`/blog`)
- Featured article showcase
- Article grid (6+ articles)
- Category filtering
- Newsletter signup

### 6. **Organizations** (`/organizations`)
- Enterprise features
- Pricing information
- Benefits showcase
- Contact CTA

### 7. **Authentication** (`/auth`)
- Login form
- Sign up form
- Social auth options
- Form validation

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
Opens at http://localhost:5173 with hot module reloading

### Production Build
```bash
npm run build
npm run preview
```

## 💡 Key Features Explained

### Resume Upload & Analysis
- Drag & drop file upload (PDF/DOCX only)
- File size limit: 2MB
- Mock AI analysis showing:
  - ATS Score
  - Skills Match percentage
  - Missing vs Matched skills
  - Project suggestions

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly buttons and inputs

### Animations
- Page transitions with Framer Motion
- Smooth button interactions
- Scroll-triggered animations
- Count-up animations for statistics

## 🎯 Customization Guide

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
  dark: '#your-color',
}
```

### Add New Pages
1. Create file in `src/pages/YourPage.jsx`
2. Add route in `App.jsx`
3. Add link in Navbar

### Modify Content
All pages use React components - simply edit the JSX content and styling.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 🔒 Privacy Features

- No backend required (frontend only)
- No data storage
- Privacy-first design
- Client-side processing

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🆘 Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### Modules not found
```bash
rm -rf node_modules package-lock.json
npm install
```

### CSS not loading
Ensure you're running from the `frontend` directory and styles rebuild on save.

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [Vite Documentation](https://vitejs.dev)

## 🎓 Extension Ideas

1. **Backend Integration**: Connect to real API for analysis
2. **Database**: Store user resumes and analysis history
3. **Authentication**: Implement real user login
4. **Payment**: Integrate PayPal for real transactions
5. **PDF Parsing**: Add actual resume parsing logic
6. **AI Integration**: Connect to OpenAI/Claude API

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review component documentation in code comments
3. Check browser console for errors

## 🎉 Next Steps

1. Install dependencies: `npm install`
2. Start development: `npm run dev`
3. Open http://localhost:5173
4. Explore all pages using the navbar
5. Test responsive design (F12 → Device Toggle)

---

**Happy coding! 🚀** Build something amazing with AuraResume AI!
