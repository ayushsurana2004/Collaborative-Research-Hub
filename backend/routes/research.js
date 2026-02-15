import express from 'express';
import ResearchHighlight from '../models/ResearchHighlight.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all research highlights
router.get('/highlights', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query = {
        $or: [
          { title: searchRegex },
          { summary: searchRegex },
          { contributors: searchRegex }
        ]
      };
    }

    const highlights = await ResearchHighlight.find(query)
      .populate('posted_by', 'name')
      .sort({ createdAt: -1 });

    res.json(highlights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single research highlight
router.get('/highlights/:id', async (req, res) => {
  try {
    const highlight = await ResearchHighlight.findById(req.params.id)
      .populate('posted_by', 'name email');

    if (!highlight) {
      return res.status(404).json({ message: 'Research highlight not found' });
    }

    res.json(highlight);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create research highlight (Admin only)
router.post('/highlights', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const { title, summary, contributors } = req.body;

    if (!title || !summary) {
      return res.status(400).json({ message: 'Title and summary are required' });
    }

    const highlight = new ResearchHighlight({
      title,
      summary,
      contributors: contributors || '',
      posted_by: req.user._id
    });

    await highlight.save();
    await highlight.populate('posted_by', 'name');

    res.status(201).json({ message: 'Research highlight posted successfully', highlight });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update research highlight (Admin only)
router.put('/highlights/:id', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const { title, summary, contributors } = req.body;

    const highlight = await ResearchHighlight.findById(req.params.id);
    if (!highlight) {
      return res.status(404).json({ message: 'Research highlight not found' });
    }

    if (title) highlight.title = title;
    if (summary) highlight.summary = summary;
    if (contributors !== undefined) highlight.contributors = contributors;

    await highlight.save();
    await highlight.populate('posted_by', 'name');

    res.json({ message: 'Research highlight updated successfully', highlight });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete research highlight (Admin only)
router.delete('/highlights/:id', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const highlight = await ResearchHighlight.findByIdAndDelete(req.params.id);
    if (!highlight) {
      return res.status(404).json({ message: 'Research highlight not found' });
    }

    res.json({ message: 'Research highlight deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
