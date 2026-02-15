import express from 'express';
import CollaborationRequest from '../models/CollaborationRequest.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Send collaboration request
router.post('/request', authMiddleware, async (req, res) => {
  try {
    const { professor_id } = req.body;
    const student_id = req.user._id;

    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can send collaboration requests' });
    }

    // Check if request already exists
    const existingRequest = await CollaborationRequest.findOne({
      student_id,
      professor_id,
      status: 'pending'
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'Request already sent to this professor' });
    }

    const request = new CollaborationRequest({
      student_id,
      professor_id
    });

    await request.save();
    await request.populate('student_id', 'name email department research_interests experience_level');
    await request.populate('professor_id', 'name email department research_interests');

    res.status(201).json({ message: 'Collaboration request sent successfully', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get pending requests for professor
router.get('/pending', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'professor') {
      return res.status(403).json({ message: 'Only professors can view pending requests' });
    }

    const requests = await CollaborationRequest.find({
      professor_id: req.user._id,
      status: 'pending'
    })
      .populate('student_id', 'name email department research_interests experience_level')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get pending requests for student
router.get('/pending-student', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can view their pending requests' });
    }

    const requests = await CollaborationRequest.find({
      student_id: req.user._id,
      status: 'pending'
    })
      .populate('professor_id', 'name email department research_interests')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update request status (accept/reject)
router.put('/request/:id', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const request = await CollaborationRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Only professor can accept/reject
    if (req.user.role !== 'professor' || request.professor_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized to update this request' });
    }

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Use "accepted" or "rejected"' });
    }

    request.status = status;
    await request.save();
    await request.populate('student_id', 'name email department research_interests experience_level');
    await request.populate('professor_id', 'name email department research_interests');

    res.json({ message: `Request ${status} successfully`, request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get active collaborations
router.get('/active', authMiddleware, async (req, res) => {
  try {
    let query = { status: 'accepted' };

    if (req.user.role === 'student') {
      query.student_id = req.user._id;
    } else if (req.user.role === 'professor') {
      query.professor_id = req.user._id;
    } else {
      return res.status(403).json({ message: 'Only students and professors can view collaborations' });
    }

    const collaborations = await CollaborationRequest.find(query)
      .populate('student_id', 'name email department research_interests experience_level')
      .populate('professor_id', 'name email department research_interests')
      .sort({ updatedAt: -1 });

    res.json(collaborations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
