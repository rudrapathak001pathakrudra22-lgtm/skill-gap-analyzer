# Skill Gap Analyzer

A professional, modern web application that analyzes the gap between your resume and job descriptions using AI (Gemini API).

## Features

- **Clean, Modern UI**: Dark-mode professional dashboard with glassmorphism design
- **Dual Input Areas**: Paste job descriptions and resumes for analysis
- **AI-Powered Analysis**: Leverages Google's Gemini API for intelligent skill matching
- **Detailed Insights**:
  - Matching Skills: Skills you already possess
  - Missing Skills: Specific gaps identified
  - Learning Roadmap: 3 actionable steps to bridge skill gaps
- **Visual Feedback**: Match percentage with an elegant circular progress indicator
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS with custom glassmorphism effects
- **Icons**: Lucide React
- **API**: Google Gemini API
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/skill-gap-analyzer.git
cd skill-gap-analyzer
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the project root:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

## How It Works

1. **Paste Job Description**: Copy and paste a job posting into the first text area
2. **Paste Your Resume**: Copy and paste your resume/CV into the second text area (or upload a file)
3. **Click Analyze**: The app sends both texts to the Gemini API
4. **Get Insights**: Receive a detailed analysis including:
   - Overall match percentage
   - List of matching skills
   - List of missing skills
   - Personalized 3-step learning roadmap

## Project Structure

```
skill-gap-analyzer/
├── src/
│   ├── components/
│   │   ├── InputSection.jsx       # Job description & resume input
│   │   ├── CircularProgress.jsx   # Match percentage indicator
│   │   ├── SkillList.jsx          # Matching & missing skills display
│   │   └── LearningRoadmap.jsx    # Learning steps component
│   ├── services/
│   │   └── geminiService.js       # Gemini API integration
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

Get your free API key from: [Google AI Studio](https://makersuite.google.com/app/apikey)

## Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Future Improvements

- **PDF Parsing**: Support for direct PDF file uploads with automatic text extraction
- **LinkedIn Integration**: Import resume and job descriptions directly from LinkedIn
- **Multiple Language Support**: Analyze skills in different languages
- **Skill Resources**: Curated learning resources (courses, tutorials) for each missing skill
- **Progress Tracking**: Save analyses and track skill development over time
- **Salary Insights**: Show salary expectations based on skill matches
- **Portfolio Integration**: Connect GitHub or portfolio links for enhanced analysis
- **Export Results**: Generate PDF or document reports

## API Response Format

The Gemini API returns JSON with the following structure:

```json
{
  "matchPercentage": 75,
  "matchingSkills": ["JavaScript", "React", "Tailwind CSS"],
  "missingSkills": ["Python", "Docker", "GraphQL"],
  "roadmap": [
    {
      "step": 1,
      "title": "Learn Python Basics",
      "description": "Complete a Python fundamentals course...",
      "duration": "2-3 weeks"
    },
    {
      "step": 2,
      "title": "Master Docker",
      "description": "Learn containerization concepts...",
      "duration": "3-4 weeks"
    },
    {
      "step": 3,
      "title": "Build GraphQL Project",
      "description": "Create a project using GraphQL...",
      "duration": "2-3 weeks"
    }
  ]
}
```

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Contact

For questions or suggestions, please open an issue on GitHub.

---

Built with ❤️ using React, Vite, and Tailwind CSS
