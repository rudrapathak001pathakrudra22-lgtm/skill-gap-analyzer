import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const SkillList = ({ matchingSkills, missingSkills }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Matching Skills */}
      <div className="glassmorphism p-6">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 size={24} className="text-green-500" />
          <h3 className="text-lg font-semibold">Matching Skills</h3>
        </div>
        <div className="space-y-2">
          {matchingSkills.length > 0 ? (
            matchingSkills.map((skill, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-3 bg-green-500/10 rounded-lg border border-green-500/30"
              >
                <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                <span className="text-sm">{skill}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">No matching skills found</p>
          )}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="glassmorphism p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle size={24} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Missing Skills</h3>
        </div>
        <div className="space-y-2">
          {missingSkills.length > 0 ? (
            missingSkills.map((skill, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-3 bg-orange-500/10 rounded-lg border border-orange-500/30"
              >
                <AlertCircle size={16} className="text-orange-500 flex-shrink-0" />
                <span className="text-sm">{skill}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">No missing skills identified</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillList;
