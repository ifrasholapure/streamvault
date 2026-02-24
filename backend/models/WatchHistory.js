/**
 * Watch History Model - Tracks progress for Continue Watching
 */
import mongoose from 'mongoose';

const watchHistorySchema = new mongoose.Schema({
  profile: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Profile',
    required: true
  },
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  currentTime: {
    type: Number,
    default: 0 // seconds
  },
  duration: {
    type: Number,
    default: 0
  },
  completed: {
    type: Boolean,
    default: false
  },
  // For series - which episode
  season: {
    type: Number,
    default: 1
  },
  episode: {
    type: Number,
    default: 1
  },
  lastWatched: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

watchHistorySchema.index({ profile: 1, movie: 1 }, { unique: true });

export default mongoose.model('WatchHistory', watchHistorySchema);
