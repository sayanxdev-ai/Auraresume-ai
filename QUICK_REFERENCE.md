# AuraResume AI - Quick Reference Guide

## 🚀 START HERE (60 seconds)

```bash
cd frontend
npm install
npm run dev
# Open http://localhost:5173
```

Done! ✅

---

## 📍 Key Files Location

### Edit **Navbar** links
→ `src/components/Navbar.jsx` (line 30-40)

### Edit **Colors & Theme**
→ `tailwind.config.js` (colors section)

### Edit **Page Content**
→ `src/pages/Home.jsx` (or any page file)

### Edit **Global Styles**
→ `src/index.css`

### Add New **Page**
1. Create `src/pages/YourPage.jsx`
2. Add to `App.jsx` routes
3. Add to Navbar

### Add New **Component**
1. Create `src/components/YourComponent.jsx`
2. Import in page or component
3. Use like `<YourComponent />`

---

## 🎨 Color Quick Reference

```javascript
// In any file, use Tailwind classes:
text-indigo-600      // Primary text
bg-indigo-600        // Primary background
border-indigo-500    // Primary border
text-purple-600      // Secondary color
bg-slate-800         // Dark background
text-white           // Light text
```

---

## 🎬 Common Animations

### Fade In Component
```javascript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
>
  Content
</motion.div>
```

### Slide In
```javascript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
>
  Content
</motion.div>
```

### Button Hover
```javascript
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click Me
</motion.button>
```

---

## 📚 Tailwind Classes Cheat Sheet

### Layout
```
p-4         padding
m-4         margin
flex        display: flex
grid        display: grid
md:grid-cols-2    2 cols on tablet+
```

### Typography
```
text-xl     text size
font-bold   font weight
text-white  text color
text-center text alignment
```

### Background
```
bg-indigo-600      background color
bg-gradient-aura   gradient background
rounded-lg         rounded corners
```

---

## 🔧 npm Commands

```bash
npm install         # Install dependencies (first time)
npm run dev         # Start local dev server
npm run build       # Create production build
npm run preview     # Preview production locally
```

---

## 📂 Component Props Example

### Passing Data to Component
```javascript
// In parent file:
<MyComponent title="Hello" count={5} />

// In MyComponent.jsx:
function MyComponent({ title, count }) {
  return <h1>{title} - {count}</h1>
}
```

---

## 🎯 When Something Breaks

1. **Page not loading?**
   → Check spelling in route path
   → Restart dev server (Ctrl+C, then `npm run dev`)

2. **Styling not working?**
   → Save file (Ctrl+S)
   → Hard refresh browser (Ctrl+Shift+R)

3. **Getting errors?**
   → Check browser console (F12)
   → Look for red text in terminal

4. **Changes not showing?**
   → Make sure you're in right file
   → Check file is saved
   → Refresh browser (F5)

---

## 📱 Test on Mobile

1. Open dev server: `npm run dev`
2. Press F12 to open DevTools
3. Click device icon (top-left)
4. Select mobile size
5. Test buttons, forms, navigation

---

## 🎓 Popular Edits

### Change App Title
File: `index.html`
Find: `<title>AuraResume AI</title>`
Change to: `<title>Your App Name</title>`

### Change Primary Color
File: `tailwind.config.js`
Find: `primary: '#6366f1'`
Change to: `primary: '#your-color'`

### Change Logo
File: `src/components/Navbar.jsx`
Find: `<span className="font-bold text-xl">AuraResume</span>`
Change to: `<span>Your Logo</span>`

### Add Navigation Link
File: `src/components/Navbar.jsx`
Add to `navItems` array:
```javascript
{ label: 'Your Page', path: '/your-page' }
```

Then add route in `src/App.jsx`:
```javascript
<Route path="/your-page" element={<YourPage />} />
```

---

## 💾 Save & Export

### Export Current Work
```bash
npm run build
# Creates 'dist' folder with production files
# Upload 'dist' folder contents to hosting
```

### Share with Others
```bash
# 1. Zip entire project
# 2. Send ZIP file
# 3. They run: npm install && npm run dev
```

---

## 🌍 Deploy in 3 Steps

### Vercel (Fastest)
1. Push code to GitHub
2. Go to https://vercel.com
3. Select repo → Auto deploys!

### Netlify
1. `npm run build`
2. Drag 'dist' folder to netlify.com
3. Done!

### GitHub Pages
1. `npm run build`
2. Install: `npm install gh-pages`
3. Add to package.json scripts:
```
"deploy": "npm run build && gh-pages -d dist"
```

---

## 🎨 Design Templates

### Basic Card
```javascript
<div className="card">
  <h2 className="text-2xl font-bold text-white mb-4">Title</h2>
  <p className="text-slate-400">Content here</p>
</div>
```

### Button Group
```javascript
<div className="flex gap-4">
  <button className="btn-primary">Primary</button>
  <button className="btn-secondary">Secondary</button>
</div>
```

### Responsive Grid
```javascript
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => (
    <div key={item.id}>{item.name}</div>
  ))}
</div>
```

---

## 📊 State Management Quick Tips

### Using State
```javascript
const [count, setCount] = useState(0)

<button onClick={() => setCount(count + 1)}>
  Count: {count}
</button>
```

### Handling Form Input
```javascript
const [email, setEmail] = useState('')

<input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="Enter email"
/>
```

### Conditional Rendering
```javascript
{isLoading ? (
  <p>Loading...</p>
) : (
  <p>Done!</p>
)}
```

---

## 🔗 Useful Links

- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion
- **Icons**: https://lucide.dev
- **VS Code**: https://code.visualstudio.com

---

## ✨ Pro Tips

1. **Use Tailwind** for all styling (no CSS needed)
2. **Check console** (F12) for helpful error messages
3. **Hot reload** works - changes show instantly
4. **Read existing code** to understand patterns
5. **Keep components small** - easier to maintain
6. **Comment your code** - helps future you
7. **Test mobile view** - use F12 device toggle

---

## 🆘 Emergency Fixes

### App won't start
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Multiple errors
```bash
npm run dev
# Messages show what's wrong
# Fix mentioned file
# Save and refresh browser
```

### Port already in use
```bash
npm run dev -- --port 3000
# Uses port 3000 instead
```

---

## 📞 File Structure Quick Map

```
frontend/
├── 📄 package.json          ← Dependencies
├── 📄 tailwind.config.js    ← Colors, theme
├── 📄 vite.config.js        ← Build config
├── index.html               ← Main HTML
└── src/
    ├── App.jsx              ← Routes setup
    ├── main.jsx             ← App entry
    ├── index.css            ← Global styles
    ├── components/          ← Reusable parts
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   └── ...more
    └── pages/               ← Page components
        ├── Home.jsx
        ├── Auth.jsx
        └── ...more
```

---

## 🎉 You're Ready!

- ✅ Know how to start (`npm run dev`)
- ✅ Know where files are
- ✅ Know how to edit
- ✅ Know how to deploy
- ✅ Have quick references

**Now go build something amazing!** 🚀

---

**Bookmark this file!** You'll use it often. 📌
