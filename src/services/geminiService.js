import axios from 'axios';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const analyzeSkillGap = async (jobDescription, resume) => {
  try {
    const prompt = `You are a skilled recruiter analyzing a candidate's resume against a job description. 
    
Job Description:
${jobDescription}

Resume/CV:
${resume}

Analyze the match between the resume and the job description. Respond ONLY with valid JSON (no markdown, no code blocks, no extra text) in this exact format:
{
  "matchPercentage": <number 0-100>,
  "matchingSkills": ["skill1", "skill2", ...],
  "missingSkills": ["skill1", "skill2", ...],
  "roadmap": [
    {
      "step": 1,
      "title": "Step title",
      "description": "Detailed description",
      "duration": "time estimate"
    },
    {
      "step": 2,
      "title": "Step title",
      "description": "Detailed description",
      "duration": "time estimate"
    },
    {
      "step": 3,
      "title": "Step title",
      "description": "Detailed description",
      "duration": "time estimate"
    }
  ]
}`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }
    );

    const content = response.data.candidates[0].content.parts[0].text;
    
    // Extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No valid JSON found in response');
    }
    
    const result = JSON.parse(jsonMatch[0]);
    return result;
  } catch (error) {
    console.error('Error analyzing skill gap:', error);
    throw error;
  }
};
