/**
 * Player - Custom video player with controls
 */
import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { moviesAPI } from '../services/api';

const Player = () => {
  const { id, season, episode } = useParams();
  const { selectedProfile } = useProfile();
  const videoRef = useRef(null);
  const [movie, setMovie] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const controlsTimeout = useRef(null);

  useEffect(() => {
    moviesAPI.getById(id)
      .then((res) => {
        const m = res.data.movie;
        setMovie(m);
        if (m.type === 'series' && m.episodes?.length && season && episode) {
          const ep = m.episodes.find(
            (e) => e.season === parseInt(season) && e.episode === parseInt(episode)
          );
          setVideoUrl(ep?.videoUrl || m.videoUrl);
        } else {
          setVideoUrl(m.videoUrl);
        }
      })
      .catch(() => setMovie(null))
      .finally(() => setLoading(false));
  }, [id, season, episode]);

  useEffect(() => {
    if (!videoRef.current || !videoUrl) return;
    videoRef.current.src = videoUrl;
  }, [videoUrl]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const ct = videoRef.current.currentTime;
    const dur = videoRef.current.duration;
    setCurrentTime(ct);
    setDuration(dur);
    setProgress(dur > 0 ? (ct / dur) * 100 : 0);
  };

  const handleSeek = (e) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = percent * videoRef.current.duration;
  };

  const handleVolumeChange = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
  };

  const toggleFullscreen = () => {
    const el = document.getElementById('player-container');
    if (!document.fullscreenElement) {
      el?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    clearTimeout(controlsTimeout.current);
    controlsTimeout.current = setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => {
    return () => clearTimeout(controlsTimeout.current);
  }, []);

  // Save progress
  useEffect(() => {
    const saveProgress = () => {
      if (selectedProfile && movie && videoRef.current && duration > 0) {
        const ct = videoRef.current.currentTime;
        moviesAPI.updateProgress(selectedProfile._id, movie._id, {
          currentTime: ct,
          duration,
          completed: ct >= duration * 0.9,
          season: parseInt(season) || 1,
          episode: parseInt(episode) || 1
        }).catch(() => {});
      }
    };
    const interval = setInterval(saveProgress, 5000);
    return () => clearInterval(interval);
  }, [selectedProfile, movie, duration, season, episode]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" /></div>;
  if (!movie || !videoUrl) return <div className="min-h-screen flex items-center justify-center">Video not available</div>;

  return (
    <div
      id="player-container"
      className="fixed inset-0 bg-black z-50 flex flex-col"
      onMouseMove={showControlsTemporarily}
      onMouseLeave={() => setShowControls(false)}
    >
      <div className="relative flex-1 flex items-center justify-center">
        <video
          ref={videoRef}
          className="w-full h-full object-contain"
          onClick={togglePlay}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleTimeUpdate}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          autoPlay
        />
        {showControls && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={togglePlay}
              className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition"
            >
              {playing ? (
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
              ) : (
                <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              )}
            </button>
          </div>
        )}
      </div>

      {showControls && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
          <div
            className="h-1 bg-gray-600 rounded cursor-pointer mb-2"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-netflix-red rounded"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={togglePlay} className="text-white hover:text-gray-300">
                {playing ? '⏸' : '▶'}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="w-24"
              />
              <span className="text-sm text-gray-400">
                {Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')} / {Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link to={`/movie/${id}`} className="text-white hover:text-gray-300 text-sm">← Back</Link>
              <button onClick={toggleFullscreen} className="text-white hover:text-gray-300">
                ⛶
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Player;
