require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const _ = require('lodash');
const JSON5 = require('json5');
const minimist = require('minimist');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Reachable vulnerability endpoints
app.post('/api/template', (req, res) => {
    const template = _.template(req.body.template || 'Hello', { variable: req.query.v });
    res.send(template({}));
});

app.post('/api/config', (req, res) => {
    const parsed = JSON5.parse(req.body.config || '{}');
    res.json({ status: 'ok', config: parsed });
});

app.get('/api/cli-args', (req, res) => {
    const args = minimist((req.query.args || '').split(' '));
    res.json({ args });
});

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
const authRoutes = require('./routes/auth');
const learningPathRoutes = require('./routes/learningPaths');

app.use('/api/auth', authRoutes);
app.use('/api/learning-paths', learningPathRoutes);
app.get('/', (req, res) => {
    res.send('Smart Learning & Habit Coach API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
