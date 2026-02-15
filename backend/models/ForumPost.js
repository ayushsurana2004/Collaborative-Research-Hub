import mongoose from 'mongoose';

const forumPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  author_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['General Research', 'Funding', 'Publication Help', 'Research Groups'],
    required: true
  }
}, {
  timestamps: true
});

const ForumPost = mongoose.model('ForumPost', forumPostSchema);

export default ForumPost;
