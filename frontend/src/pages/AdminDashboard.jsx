/**
 * Admin Dashboard - Manage movies, users, analytics
 */
import { useState, useEffect } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { adminAPI, moviesAPI } from '../services/api';
import ImageWithFallback from '../components/ImageWithFallback';

const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getDashboard()
      .then((res) => setStats(res.data.stats))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-lg p-6">
          <p className="text-gray-400 text-sm">Total Users</p>
          <p className="text-3xl font-bold">{stats?.totalUsers ?? 0}</p>
        </div>
        <div className="glass-card rounded-lg p-6">
          <p className="text-gray-400 text-sm">Total Movies</p>
          <p className="text-3xl font-bold">{stats?.totalMovies ?? 0}</p>
        </div>
        <div className="glass-card rounded-lg p-6">
          <p className="text-gray-400 text-sm">Active Subscriptions</p>
          <p className="text-3xl font-bold">{stats?.activeSubscriptions ?? 0}</p>
        </div>
        <div className="glass-card rounded-lg p-6">
          <p className="text-gray-400 text-sm">Total Profiles</p>
          <p className="text-3xl font-bold">{stats?.totalProfiles ?? 0}</p>
        </div>
      </div>
    </div>
  );
};

const UsersManage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getUsers()
      .then((res) => setUsers(res.data.users || []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  const toggleBlock = async (id, block) => {
    try {
      await adminAPI.blockUser(id, block);
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, isBlocked: block } : u)));
    } catch (e) {
      alert(e.response?.data?.message || 'Failed');
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Manage Users</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-600">
                <th className="py-3">Email</th>
                <th className="py-3">Status</th>
                <th className="py-3">Subscription</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-gray-700">
                  <td className="py-3">{u.email}</td>
                  <td className="py-3">{u.isBlocked ? <span className="text-red-400">Blocked</span> : <span className="text-green-400">Active</span>}</td>
                  <td className="py-3">{u.subscriptionPlan || 'None'}</td>
                  <td className="py-3">
                    <button
                      onClick={() => toggleBlock(u._id, !u.isBlocked)}
                      className={`px-3 py-1 rounded text-sm ${u.isBlocked ? 'bg-green-600' : 'bg-red-600'} hover:opacity-90`}
                    >
                      {u.isBlocked ? 'Unblock' : 'Block'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const MoviesManage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = () => {
    moviesAPI.getAll({ limit: 100 })
      .then((res) => setMovies(res.data.movies || []))
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this movie?')) return;
    try {
      await adminAPI.deleteMovie(id);
      loadMovies();
    } catch (e) {
      alert('Failed to delete');
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const data = {
      title: form.title,
      year: parseInt(form.year),
      description: form.description || 'No description',
      type: form.type || 'movie',
      poster: form.poster,
      thumbnail: form.thumbnail || form.poster,
      banner: form.banner || form.poster,
      videoUrl: form.videoUrl,
      trailerUrl: form.trailerUrl || '',
      genre: form.genre ? form.genre.split(',').map(g => g.trim()) : [],
      director: form.director || '',
      rating: parseFloat(form.rating) || 0,
      duration: parseInt(form.duration) || 0,
      isTrending: !!form.isTrending,
      isNewRelease: !!form.isNewRelease
    };
    try {
      await adminAPI.addMovie(data);
      setForm({});
      loadMovies();
      setEditing(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add');
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Manage Movies</h1>
      <button
        onClick={() => setEditing('new')}
        className="mb-4 px-4 py-2 bg-netflix-red rounded hover:bg-red-600"
      >
        + Add Movie
      </button>

      {editing === 'new' && (
        <form onSubmit={handleAdd} className="glass-card rounded-lg p-6 mb-6 max-w-2xl">
          <h3 className="text-lg font-bold mb-4">Add New Movie</h3>
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="Title" required value={form.title || ''} onChange={(e) => setForm({...form, title: e.target.value})} className="px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Year" type="number" required value={form.year || ''} onChange={(e) => setForm({...form, year: e.target.value})} className="px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Poster URL" value={form.poster || ''} onChange={(e) => setForm({...form, poster: e.target.value})} className="col-span-2 px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Thumbnail URL" value={form.thumbnail || ''} onChange={(e) => setForm({...form, thumbnail: e.target.value})} className="col-span-2 px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Banner URL" value={form.banner || ''} onChange={(e) => setForm({...form, banner: e.target.value})} className="col-span-2 px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Video URL" required value={form.videoUrl || ''} onChange={(e) => setForm({...form, videoUrl: e.target.value})} className="col-span-2 px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Trailer URL" value={form.trailerUrl || ''} onChange={(e) => setForm({...form, trailerUrl: e.target.value})} className="col-span-2 px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Genre (comma sep)" value={form.genre || ''} onChange={(e) => setForm({...form, genre: e.target.value})} className="px-3 py-2 bg-netflix-gray rounded" />
            <select value={form.type || 'movie'} onChange={(e) => setForm({...form, type: e.target.value})} className="px-3 py-2 bg-netflix-gray rounded">
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
            <input placeholder="Description" value={form.description || ''} onChange={(e) => setForm({...form, description: e.target.value})} className="col-span-2 px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Director" value={form.director || ''} onChange={(e) => setForm({...form, director: e.target.value})} className="px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Rating" type="number" step="0.1" value={form.rating || ''} onChange={(e) => setForm({...form, rating: e.target.value})} className="px-3 py-2 bg-netflix-gray rounded" />
            <input placeholder="Duration (mins)" type="number" value={form.duration || ''} onChange={(e) => setForm({...form, duration: e.target.value})} className="px-3 py-2 bg-netflix-gray rounded" />
            <label className="col-span-2 flex items-center gap-2">
              <input type="checkbox" checked={form.isTrending || false} onChange={(e) => setForm({...form, isTrending: e.target.checked})} />
              Trending
            </label>
            <label className="col-span-2 flex items-center gap-2">
              <input type="checkbox" checked={form.isNewRelease || false} onChange={(e) => setForm({...form, isNewRelease: e.target.checked})} />
              New Release
            </label>
          </div>
          <div className="flex gap-2 mt-4">
            <button type="submit" className="px-4 py-2 bg-netflix-red rounded">Add</button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border border-gray-500 rounded">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <p>Loading...</p> : (
        <div className="space-y-2">
          {movies.map((m) => (
            <div key={m._id} className="flex items-center gap-4 p-4 glass-card rounded">
              <ImageWithFallback src={m.thumbnail || m.poster} alt="" className="w-16 h-24 object-cover rounded" loading="lazy" />
              <div className="flex-1">
                <p className="font-semibold">{m.title}</p>
                <p className="text-sm text-gray-400">{m.year} • {m.type}</p>
              </div>
              <button onClick={() => handleDelete(m._id)} className="px-3 py-1 bg-red-600 rounded text-sm">Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="flex">
        <aside className="w-56 min-h-screen glass-card border-r border-white/10 py-4">
          <NavLink to="/admin" end className={({ isActive }) => `block px-6 py-3 ${isActive ? 'text-netflix-red' : 'text-gray-400 hover:text-white'}`}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => `block px-6 py-3 ${isActive ? 'text-netflix-red' : 'text-gray-400 hover:text-white'}`}>
            Users
          </NavLink>
          <NavLink to="/admin/movies" className={({ isActive }) => `block px-6 py-3 ${isActive ? 'text-netflix-red' : 'text-gray-400 hover:text-white'}`}>
            Movies
          </NavLink>
        </aside>
        <div className="flex-1">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="users" element={<UsersManage />} />
            <Route path="movies" element={<MoviesManage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
