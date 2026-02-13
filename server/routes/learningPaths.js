const express = require('express');
const router = express.Router();
const { generateLearningPath } = require('../services/aiService');

router.post('/generate', async (req, res) => {
    try {
        const { topic, goal, timePerDay, level } = req.body;

        if (!topic || !goal) {
            return res.status(400).json({ error: 'Topic and goal are required' });
        }

        const path = await generateLearningPath(topic, goal, { timePerDay, level });
        res.json(path);
    } catch (error) {
        res.status(500).json({ error: 'Failed to generate learning path' });
    }
});

module.exports = router;
