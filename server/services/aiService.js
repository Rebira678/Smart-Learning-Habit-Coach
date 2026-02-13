const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateLearningPath = async (topic, goal, timeParams) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
      Create a structured learning path for a user who wants to learn "${topic}".
      Their main goal is: "${goal}".
      They have ${timeParams.timePerDay} available per day and their experience level is ${timeParams.level}.
      
      Generate a JSON response with the following structure:
      {
        "title": "Course Title",
        "description": "Brief overview",
        "totalDuration": "Estimated weeks",
        "modules": [
          {
            "id": 1,
            "title": "Module Title",
            "type": "video|article|quiz|project",
            "duration": "Estimated time",
            "description": "What they will learn"
          }
        ]
      }
      Only return valid JSON. Do not include markdown formatting.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(cleanJson);
    } catch (error) {
        console.error("Error generating learning path:", error);
        throw new Error("Failed to generate learning path");
    }
};

module.exports = { generateLearningPath };
