require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB Atlas (fablewell)'))
    .catch((err) => console.error('MongoDB connection error:', err));

const storySchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    genre: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    fullText: { type: String, required: true },
    author: { type: String, default: 'Anonymous' }
}, { timestamps: true });

const Story = mongoose.model('Story', storySchema);

app.get('/', async (req, res) => {
    res.json({ message: 'FableWell API is running' });
});

app.get('/api/stories', async (req, res) => {
    try {
        const stories = await Story.find().sort({ createdAt: -1 });
        res.json(stories);
    }   catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/stories', async (req, res) => {
    try { 
        const newStory = new Story(req.body);
        const savedStory = await newStory.save();
        res.status(201).json(savedStory);
    }   catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/stories/:id', async (req, res) => {
    try {
        const updatedStory = await Story.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedStory) return res.status(404).json({ error: 'Story not found' });
        res.json(updatedStory);
    }   catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/stories/:id', async (req, res) => {
    try {
        const deletedStory = await Story.findByIdAndDelete(req.params.id);
        if (!deletedStory) return res.status(404).json({ error: 'Story not found' });
        res.json({ message: 'Story deleted successfully', id: req.params.id });
    }   catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});