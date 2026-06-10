# KolkataLens — Deployment Guide

## ✅ Fixed in this version
1. **Real Kolkata Map** — Leaflet.js with OpenStreetMap dark tiles, actual GPS coordinates, clickable pins
2. **Quiz Buttons** — All difficulty/topic buttons and Start Quiz now work correctly
3. **Explore AI** — World language search (40+ languages), bullet-point story output, TTS on/off toggle, strict language generation
4. **Explore AI** — Removed "Powered by Groq AI" line from placeholder
5. **Community Submissions** — New section to submit heritage sites, stored locally
6. **Photos** — Robust loading with graceful fallbacks

## 📸 IMPORTANT: Photos for Deployment

The `photo/` folder MUST be uploaded alongside your HTML files. When deploying to:

### GitHub Pages
- Make sure the `photo/` folder is committed to your repository
- Files must be: `photo/photo1.jpg` through `photo/photo9.jpg`
- Linux servers are case-sensitive: use lowercase filenames exactly

### Netlify / Vercel
- Drag-and-drop the entire project folder including `photo/`
- Or link your GitHub repo that includes the `photo/` folder

### Checking photos are there
After deployment, open: `https://yoursite.com/photo/photo1.jpg`
If you see the image, photos are deployed correctly.

## 📁 File Structure
```
kolkatalens/
├── index.html
├── explore.html
├── map.html
├── quiz.html
├── about.html
├── css/
│   ├── style.css
│   ├── explore.css
│   ├── map.css
│   ├── quiz.css
│   └── about.css
├── js/
│   ├── explore.js
│   ├── quiz.js
│   ├── map.js
│   └── main.js
└── photo/          ← MUST BE UPLOADED
    ├── photo1.jpg
    ├── photo2.jpg
    └── ... (through photo9.jpg)
```
