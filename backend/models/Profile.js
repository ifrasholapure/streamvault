/**
 * Profile Model - Multiple profiles per account (like Netflix)
 */
import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 20
  },
  avatar: {
    type: String,
    default: 'avatar1',
    enum: ['avatar1', 'avatar2', 'avatar3', 'avatar4', 'avatar5', 'avatar6', 'avatar7', 'avatar8']
  },
  isKidsProfile: {
    type: Boolean,
    default: false
  },
  watchlist: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie'
  }],
  liked: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie'
  }],
  disliked: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie'
  }]
}, {
  timestamps: true
});

// Index for faster lookups
profileSchema.index({ user: 1 });

export default mongoose.model('Profile', profileSchema);
