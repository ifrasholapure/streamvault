/**
 * Profile Controller - Netflix-style multiple profiles
 */
import Profile from '../models/Profile.js';
import User from '../models/User.js';
import Movie from '../models/Movie.js';

// @desc    Get all profiles for user
export const getProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find({ user: req.user.id }).populate('watchlist liked disliked');
    res.json({ success: true, profiles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new profile
export const createProfile = async (req, res) => {
  try {
    const { name, avatar, isKidsProfile } = req.body;

    const count = await Profile.countDocuments({ user: req.user.id });
    if (count >= 5) {
      return res.status(400).json({ success: false, message: 'Maximum 5 profiles per account' });
    }

    const profile = await Profile.create({
      user: req.user.id,
      name,
      avatar: avatar || 'avatar1',
      isKidsProfile: isKidsProfile || false
    });

    res.status(201).json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update profile
export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    res.json({ success: true, profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete profile
export const deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    res.json({ success: true, message: 'Profile deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add/remove watchlist
export const toggleWatchlist = async (req, res) => {
  try {
    const { profileId, movieId } = req.params;
    const profile = await Profile.findOne({ _id: profileId, user: req.user.id });

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    const idx = profile.watchlist.indexOf(movieId);
    if (idx > -1) {
      profile.watchlist.splice(idx, 1);
      await profile.save();
      return res.json({ success: true, inWatchlist: false });
    } else {
      profile.watchlist.push(movieId);
      await profile.save();
      return res.json({ success: true, inWatchlist: true });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Like/Dislike movie
export const rateMovie = async (req, res) => {
  try {
    const { profileId, movieId } = req.params;
    const { action } = req.body; // 'like' | 'dislike' | 'remove'

    const profile = await Profile.findOne({ _id: profileId, user: req.user.id });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    const lidx = profile.liked.indexOf(movieId);
    const didx = profile.disliked.indexOf(movieId);

    if (action === 'like') {
      if (didx > -1) profile.disliked.splice(didx, 1);
      if (lidx === -1) profile.liked.push(movieId);
    } else if (action === 'dislike') {
      if (lidx > -1) profile.liked.splice(lidx, 1);
      if (didx === -1) profile.disliked.push(movieId);
    } else {
      if (lidx > -1) profile.liked.splice(lidx, 1);
      if (didx > -1) profile.disliked.splice(didx, 1);
    }

    await profile.save();
    res.json({ success: true, liked: profile.liked.includes(movieId), disliked: profile.disliked.includes(movieId) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get watchlist for profile
export const getWatchlist = async (req, res) => {
  try {
    const profile = await Profile.findOne({ _id: req.params.profileId, user: req.user.id })
      .populate('watchlist');
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });
    res.json({ success: true, watchlist: profile.watchlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
