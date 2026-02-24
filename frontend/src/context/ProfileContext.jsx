/**
 * Profile Context - Selected profile for watchlist, history
 */
import { createContext, useContext, useState, useEffect } from 'react';
import { profilesAPI } from '../services/api';
import { useAuth } from './AuthContext';

const ProfileContext = createContext(null);

export const ProfileProvider = ({ children }) => {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setLoading(true);
      profilesAPI.getAll()
        .then((res) => {
          setProfiles(res.data.profiles);
          const saved = localStorage.getItem('selectedProfile');
          const parsed = saved ? JSON.parse(saved) : null;
          if (parsed && res.data.profiles.find(p => p._id === parsed._id)) {
            setSelectedProfile(parsed);
          } else if (res.data.profiles.length > 0) {
            setSelectedProfile(res.data.profiles[0]);
          }
        })
        .catch(() => setProfiles([]))
        .finally(() => setLoading(false));
    } else {
      setProfiles([]);
      setSelectedProfile(null);
    }
  }, [user]);

  useEffect(() => {
    if (selectedProfile) {
      localStorage.setItem('selectedProfile', JSON.stringify(selectedProfile));
    }
  }, [selectedProfile]);

  const refreshProfiles = async () => {
    if (!user) return;
    const res = await profilesAPI.getAll();
    setProfiles(res.data.profiles);
  };

  return (
    <ProfileContext.Provider value={{ profiles, selectedProfile, setSelectedProfile, loading, refreshProfiles }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);
