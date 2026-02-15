import express from 'express';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Update user profile
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { department, research_interests, experience_level } = req.body;
    const updates = {};

    if (department !== undefined) updates.department = department;
    if (research_interests !== undefined) updates.research_interests = research_interests;
    if (experience_level !== undefined) updates.experience_level = experience_level;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search professors
router.get('/search/professors', authMiddleware, async (req, res) => {
  try {
    const { query } = req.query;
    const searchRegex = new RegExp(query || '', 'i');

    const professors = await User.find({
      role: 'professor',
      $or: [
        { name: searchRegex },
        { research_interests: searchRegex },
        { department: searchRegex }
      ]
    }).select('-password');

    res.json(professors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Recommend professors based on interests
router.get('/recommend/professors', authMiddleware, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    if (!currentUser || !currentUser.research_interests) {
      return res.json([]);
    }

    const professors = await User.find({
      role: 'professor',
      research_interests: { $exists: true, $ne: '' }
    }).select('-password');

    const interestsLower = currentUser.research_interests.toLowerCase();
    const interestsKeywords = interestsLower.split(',').map(k => k.trim());

    const recommendations = professors
      .map(prof => {
        if (!prof.research_interests) return null;

        const profInterestsLower = prof.research_interests.toLowerCase();
        const profKeywords = profInterestsLower.split(',').map(k => k.trim());

        const matches = interestsKeywords.filter(keyword =>
          profKeywords.some(profKw => profKw.includes(keyword) || keyword.includes(profKw))
        ).length;

        if (matches > 0) {
          const score = Math.min(Math.round((matches / interestsKeywords.length) * 100), 100);
          return {
            ...prof.toObject(),
            compatibility: score
          };
        }
        return null;
      })
      .filter(prof => prof !== null)
      .sort((a, b) => b.compatibility - a.compatibility);

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Find research partners (students)
router.get('/find/partners', authMiddleware, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    if (!currentUser || currentUser.role !== 'student') {
      return res.status(403).json({ message: 'Only students can find partners' });
    }

    if (!currentUser.research_interests || !currentUser.department) {
      return res.json([]);
    }

    const students = await User.find({
      role: 'student',
      _id: { $ne: currentUser._id },
      research_interests: { $exists: true, $ne: '' }
    }).select('-password');

    const interestsLower = currentUser.research_interests.toLowerCase();
    const interestsKeywords = interestsLower.split(',').map(k => k.trim());

    const partners = students
      .map(student => {
        if (!student.research_interests) return null;

        const studentInterestsLower = student.research_interests.toLowerCase();
        const studentKeywords = studentInterestsLower.split(',').map(k => k.trim());

        const deptMatch = student.department === currentUser.department ? 30 : 0;

        const matches = interestsKeywords.filter(keyword =>
          studentKeywords.some(studentKw => studentKw.includes(keyword) || keyword.includes(studentKw))
        ).length;

        const interestScore = Math.min(Math.round((matches / Math.max(interestsKeywords.length, 1)) * 70), 70);
        const totalScore = deptMatch + interestScore;

        if (totalScore > 0) {
          return {
            ...student.toObject(),
            compatibility: totalScore
          };
        }
        return null;
      })
      .filter(partner => partner !== null)
      .sort((a, b) => b.compatibility - a.compatibility);

    res.json(partners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
