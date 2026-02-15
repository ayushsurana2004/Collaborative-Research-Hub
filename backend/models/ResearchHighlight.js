import mongoose from 'mongoose';

const researchHighlightSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  summary: {
    type: String,
    required: true
  },
  contributors: {
    type: String,
    default: ''
  },
  posted_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

const ResearchHighlight = mongoose.model('ResearchHighlight', researchHighlightSchema);

export default ResearchHighlight;
