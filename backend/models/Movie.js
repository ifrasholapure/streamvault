/**
 * Movie/Series Model - Content metadata and streaming info
 */
import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['movie', 'series'],
    default: 'movie'
  },
  poster: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    required: true
  },
  banner: {
    type: String,
    default: null
  },
  trailerUrl: {
    type: String,
    default: null
  },
  videoUrl: {
    type: String,
    required: true
  },
  // For series - array of episode video URLs
  episodes: [{
    season: Number,
    episode: Number,
    title: String,
    videoUrl: String,
    duration: Number
  }],
  genre: [{
    type: String,
    enum: ['Action', 'Drama', 'Comedy', 'Thriller', 'Horror', 'Romance', 'Sci-Fi', 'Documentary']
  }],
  year: {
    type: Number,
    required: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 10
  },
  duration: {
    type: Number,
    default: 0 // in minutes
  },
  cast: [{
    type: String
  }],
  director: {
    type: String,
    default: ''
  },
  isTrending: {
    type: Boolean,
    default: false
  },
  isNewRelease: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  minSubscriptionPlan: {
    type: String,
    enum: ['basic', 'standard', 'premium', 'free'],
    default: 'basic'
  },
  adultContent: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

movieSchema.index({ title: 'text', description: 'text' });
movieSchema.index({ genre: 1 });
movieSchema.index({ isTrending: 1, isNewRelease: 1 });

export default mongoose.model('Movie', movieSchema);
