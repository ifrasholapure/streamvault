/**
 * Login - User authentication
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/profiles');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-netflix-black">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-card rounded-lg p-8">
          <h1 className="text-3xl font-bold text-center mb-6">Sign In</h1>
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 text-red-400 rounded text-sm">{error}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-netflix-gray rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-netflix-red"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 bg-netflix-gray rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-netflix-red"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-netflix-red text-white font-semibold rounded hover:bg-red-600 transition disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="mt-4 text-center text-gray-400 text-sm">
            New to StreamVault? <Link to="/register" className="text-netflix-red hover:underline">Sign up now</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
