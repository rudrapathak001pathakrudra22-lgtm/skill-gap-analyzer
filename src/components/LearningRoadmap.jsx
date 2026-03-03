import React from 'react';
import { MapPin, Clock, CheckCircle } from 'lucide-react';

const LearningRoadmap = ({ roadmap }) => {
  return (
    <div className="glassmorphism p-6 mt-8">
      <div className="flex items-center gap-2 mb-6">
        <MapPin size={24} className="text-blue-500" />
        <h3 className="text-lg font-semibold">Learning Roadmap</h3>
      </div>
      <div className="space-y-4">
        {roadmap.map((step, idx) => (
          <div
            key={idx}
            className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30 hover:border-blue-500/50 transition"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-semibold flex-shrink-0">
                {step.step}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-white mb-1">{step.title}</h4>
                <p className="text-sm text-gray-300 mb-2">{step.description}</p>
                <div className="flex items-center gap-2 text-xs text-blue-400">
                  <Clock size={14} />
                  <span>{step.duration}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningRoadmap;
