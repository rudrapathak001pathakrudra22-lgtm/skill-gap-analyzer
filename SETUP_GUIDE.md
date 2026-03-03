# Skill Gap Analyzer - Setup Guide

## Project Overview

You've created a professional **Skill Gap Analyzer** web application that:
- ✅ Uses React with Vite for optimal performance
- ✅ Features a dark-mode glassmorphism UI with Tailwind CSS
- ✅ Integrates Google's Gemini API for intelligent skill analysis
- ✅ Provides visual match percentage, skill lists, and learning roadmaps
- ✅ Includes Lucide React icons for professional design

## What's Included

### Core Files
- **App.jsx** - Main application component with state management
- **components/** - Reusable UI components:
  - InputSection.jsx - Job description and resume input
  - CircularProgress.jsx - Match percentage visualization
  - SkillList.jsx - Displays matching and missing skills
  - LearningRoadmap.jsx - Shows 3-step learning plan
- **services/geminiService.js** - Gemini API integration
- **index.css** - Custom Tailwind styles and animations

### Configuration Files
- **vite.config.js** - Vite build configuration
- **tailwind.config.js** - Tailwind CSS customization
- **postcss.config.js** - PostCSS configuration
- **package.json** - Dependencies and scripts

### Documentation
- **README.md** - Complete project documentation
- **.env.example** - Environment variables template

## Next Steps

### 1. Install Node.js Dependencies
You'll need Node.js installed first. Once you have it, run:

```bash
npm install
```

### 2. Get Your Gemini API Key
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account (or create one)
3. Click "Create new API key"
4. Copy the key

### 3. Configure Environment Variables
1. Create a file named `.env` in the project root
2. Add your API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

### 4. Start Development Server
```bash
npm run dev
```

The app will run at `http://localhost:5173`

### 5. Build for Production
```bash
npm run build
```

## Features Explained

### 1. **Input Section**
- Two text areas for job description and resume
- File upload support for resume (.txt, .pdf, .doc, .docx)
- Analyze button with loading state

### 2. **AI Analysis**
- Sends both texts to Gemini API via a smart prompt
- Receives JSON response with:
  - Match percentage (0-100)
  - List of matching skills
  - List of missing skills
  - 3-step learning roadmap with timelines

### 3. **Visual Results**
- Circular progress indicator showing match percentage
- Color-coded skill lists (green for matching, orange for missing)
- Detailed learning roadmap with step numbers and durations

### 4. **Responsive Design**
- Mobile-friendly layout
- Glassmorphism effects for modern aesthetic
- Dark theme optimized for eye comfort

## Customization Ideas

### To Change Colors
Edit **index.css** and **tailwind.config.js** to modify:
- Primary gradient (green to emerald)
- Glass background colors
- Text colors

### To Modify Analysis
Edit **services/geminiService.js** to:
- Change the prompt template
- Adjust JSON response structure
- Add new analysis categories

### To Add Features
Common additions:
- Save analysis history to localStorage
- Export results as PDF
- Add skill search/filtering
- Integrate with LinkedIn
- Add multiple language support

## Deployment Options

### Vercel (Recommended)
```bash
npm run build
# Then connect your GitHub repo to Vercel
```

### Netlify
- Connect your repository
- Build command: `npm run build`
- Publish directory: `dist`

### Self-Hosted
1. Run `npm run build`
2. Upload the `dist/` folder to your server
3. Configure your web server to serve index.html

## Troubleshooting

### "API Key not found"
- Check .env file exists in project root
- Verify variable name is exactly `VITE_GEMINI_API_KEY`
- Restart dev server after adding .env

### "Invalid JSON from API"
- Ensure Gemini API key is valid
- Check rate limits haven't been exceeded
- Verify the prompt format in geminiService.js

### Dependencies not installing
- Delete `node_modules/` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is v16+

## LinkedIn Content Ideas

### Screenshot Posts
- "Building a Skill Gap Analyzer with React & Gemini API"
- Before/after UI screenshots
- Feature walkthrough GIFs

### Article Ideas
- "How to Integrate Google's Gemini API with React"
- "Creating Glassmorphism UI with Tailwind CSS"
- "Vite: The Future of Frontend Build Tools"

## GitHub Profile Enhancement

1. Commit frequently with descriptive messages
2. Add this badge to README:
   ```markdown
   ![React](https://img.shields.io/badge/React-18-blue)
   ![Vite](https://img.shields.io/badge/Vite-5-purple)
   ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)
   ```
3. Document API integration process
4. Share learning roadmap in Issues for community feedback

## Additional Resources

- **Vite Docs**: https://vitejs.dev/
- **React Docs**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/
- **Gemini API**: https://ai.google.dev/
- **Lucide Icons**: https://lucide.dev/

---

**Your project is ready to go! Start with `npm install` and follow the setup steps above.**
