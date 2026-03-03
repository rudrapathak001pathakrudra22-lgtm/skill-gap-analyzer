import React, { useState } from 'react';
import { FileUp, Zap, Loader } from 'lucide-react';

const InputSection = ({ onAnalyze, isLoading }) => {
  const [jobDescription, setJobDescription] = useState('');
  const [resume, setResume] = useState('');

  const handleFileUpload = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setter(event.target.result);
      };
      reader.readAsText(file);
    }
  };

  const handleAnalyze = () => {
    if (jobDescription.trim() && resume.trim()) {
      onAnalyze(jobDescription, resume);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Job Description Input */}
      <div className="glassmorphism p-6">
        <h3 className="text-lg font-semibold mb-4 text-white">Job Description</h3>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          className="w-full h-48 bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
        />
      </div>

      {/* Resume Input */}
      <div className="glassmorphism p-6">
        <h3 className="text-lg font-semibold mb-4 text-white">Resume/CV</h3>
        <textarea
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          placeholder="Paste your resume/CV here or upload a file..."
          className="w-full h-48 bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 resize-none"
        />
        <label className="flex items-center gap-2 mt-4 cursor-pointer text-blue-400 hover:text-blue-300 transition">
          <FileUp size={18} />
          <span className="text-sm">Upload Resume</span>
          <input
            type="file"
            accept=".txt,.pdf,.doc,.docx"
            onChange={(e) => handleFileUpload(e, setResume)}
            className="hidden"
          />
        </label>
      </div>

      {/* Analyze Button */}
      <div className="md:col-span-2">
        <button
          onClick={handleAnalyze}
          disabled={isLoading || !jobDescription.trim() || !resume.trim()}
          className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader size={20} className="animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Zap size={20} />
              Analyze Skill Gap
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputSection;
