import React, { useState } from 'react';
import InputSection from './components/InputSection';
import CircularProgress from './components/CircularProgress';
import SkillList from './components/SkillList';
import LearningRoadmap from './components/LearningRoadmap';
import { analyzeSkillGap } from './services/geminiService';
import { AlertCircle } from 'lucide-react';
import './index.css';

function App() {
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (jobDescription, resume) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeSkillGap(jobDescription, resume);
      setAnalysis(result);
    } catch (err) {
      setError(
        err.message || 'Failed to analyze skill gap. Please check your API key and try again.'
      );
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-text mb-2">
            Skill Gap Analyzer
          </h1>
          <p className="text-gray-400 text-lg">
            Discover the gap between your skills and the job you want
          </p>
        </div>

        {/* Input Section */}
        <InputSection onAnalyze={handleAnalyze} isLoading={isLoading} />

        {/* Error Message */}
        {error && (
          <div className="glassmorphism p-6 mb-8 border-l-4 border-red-500 bg-red-500/10">
            <div className="flex items-start gap-3">
              <AlertCircle size={24} className="text-red-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-red-400 mb-1">Error</h4>
                <p className="text-sm text-red-300">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        {analysis && (
          <div className="space-y-6">
            {/* Match Percentage */}
            <div className="glassmorphism p-8 flex flex-col items-center">
              <h2 className="text-2xl font-semibold mb-6">Overall Match</h2>
              <CircularProgress percentage={analysis.matchPercentage} />
              <p className="text-gray-400 mt-6 text-center">
                Your resume matches <span className="text-green-400 font-semibold">
                  {analysis.matchPercentage}%
                </span> of the job requirements
              </p>
            </div>

            {/* Skills Comparison */}
            <SkillList
              matchingSkills={analysis.matchingSkills}
              missingSkills={analysis.missingSkills}
            />

            {/* Learning Roadmap */}
            {analysis.roadmap && analysis.roadmap.length > 0 && (
              <LearningRoadmap roadmap={analysis.roadmap} />
            )}
          </div>
        )}

        {/* Empty State */}
        {!analysis && !isLoading && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">
              Fill in both fields and click "Analyze Skill Gap" to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
