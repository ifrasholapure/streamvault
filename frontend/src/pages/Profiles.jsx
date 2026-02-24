/**
 * Profiles - Netflix-style profile selection
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { profilesAPI, paymentsAPI } from '../services/api';

const AVATARS = [
  { id: 'avatar1', emoji: '👤', color: 'from-blue-500 to-blue-700' },
  { id: 'avatar2', emoji: '👥', color: 'from-green-500 to-green-700' },
  { id: 'avatar3', emoji: '🎭', color: 'from-purple-500 to-purple-700' },
  { id: 'avatar4', emoji: '🌟', color: 'from-yellow-500 to-yellow-700' },
  { id: 'avatar5', emoji: '🔥', color: 'from-red-500 to-red-700' }
];

const Profiles = () => {
  const { user } = useAuth();
  const { profiles, selectedProfile, setSelectedProfile, refreshProfiles } = useProfile();
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState('avatar1');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAddProfile = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setLoading(true);
    try {
      await profilesAPI.create({ name: newName.trim(), avatar: newAvatar });
      await refreshProfiles();
      setAdding(false);
      setNewName('');
      setNewAvatar('avatar1');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProfile = (profile) => {
    setSelectedProfile(profile);
    navigate('/');
  };

  const handleSubscribe = async (plan) => {
    try {
      const res = await paymentsAPI.createCheckout(plan);
      if (res.data.url) window.location.href = res.data.url;
    } catch (err) {
      alert(err.response?.data?.message || 'Payment setup failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Who's watching?</h1>
        <p className="text-gray-400">Select a profile or add a new one</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12"
      >
        {profiles.map((profile) => (
          <motion.button
            key={profile._id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectProfile(profile)}
            className="flex flex-col items-center group"
          >
            <div className={`w-24 h-24 md:w-32 md:h-32 rounded-lg bg-gradient-to-br ${AVATARS.find(a => a.id === profile.avatar)?.color || 'from-gray-500'} flex items-center justify-center text-4xl md:text-5xl border-2 border-transparent group-hover:border-white transition`}>
              {AVATARS.find(a => a.id === profile.avatar)?.emoji || '👤'}
            </div>
            <p className="mt-3 text-gray-400 group-hover:text-white transition">{profile.name}</p>
            {profile.isKidsProfile && (
              <span className="text-xs text-amber-400">Kids</span>
            )}
          </motion.button>
        ))}

        {profiles.length < 5 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setAdding(true)}
            className="flex flex-col items-center group"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg bg-netflix-gray flex items-center justify-center border-2 border-dashed border-gray-600 group-hover:border-white transition">
              <span className="text-4xl text-gray-400">+</span>
            </div>
            <p className="mt-3 text-gray-400 group-hover:text-white transition">Add Profile</p>
          </motion.button>
        )}
      </motion.div>

      {/* Subscription CTA - show if user has no active subscription */}
      {user && user.subscriptionStatus !== 'active' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-lg p-6 max-w-md text-center"
        >
          <h3 className="text-xl font-bold mb-2">Unlock Premium Content</h3>
          <p className="text-gray-400 text-sm mb-4">Subscribe to access all movies and series</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={() => handleSubscribe('basic')} className="px-4 py-2 bg-netflix-red rounded text-sm hover:bg-red-600">Basic $9.99/mo</button>
            <button onClick={() => handleSubscribe('standard')} className="px-4 py-2 bg-netflix-red rounded text-sm hover:bg-red-600">Standard $14.99/mo</button>
            <button onClick={() => handleSubscribe('premium')} className="px-4 py-2 bg-netflix-red rounded text-sm hover:bg-red-600">Premium $19.99/mo</button>
          </div>
        </motion.div>
      )}

      {/* Add Profile Modal */}
      {adding && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-lg p-8 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold mb-6">Add Profile</h2>
            <form onSubmit={handleAddProfile} className="space-y-4">
              <input
                type="text"
                placeholder="Profile name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                maxLength={20}
                className="w-full px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
              />
              <div className="flex gap-2 flex-wrap">
                {AVATARS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setNewAvatar(a.id)}
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${a.color} flex items-center justify-center text-xl ${newAvatar === a.id ? 'ring-2 ring-white' : ''}`}
                  >
                    {a.emoji}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAdding(false)}
                  className="flex-1 py-2 border border-gray-500 rounded hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || !newName.trim()}
                  className="flex-1 py-2 bg-netflix-red rounded hover:bg-red-600 disabled:opacity-50"
                >
                  Add
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Profiles;
