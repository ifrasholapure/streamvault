/**
 * Contact - Support form and info
 */
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';

const Contact = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') || '';
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      subject: role ? `Application: ${role}` : 'General Inquiry'
    }));
  }, [role]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageLayout
      title="Contact Us"
      subtitle="We'd love to hear from you"
    >
      <section className="page-section">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-lg p-8 text-center"
          >
            <div className="text-4xl mb-4">✓</div>
            <h3 className="text-xl font-semibold text-white mb-2">Message Sent</h3>
            <p className="text-gray-300">
              Thank you for reaching out. We'll get back to you within 24-48 hours.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="page-form space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red"
                placeholder="Subject"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 bg-netflix-gray rounded text-white focus:outline-none focus:ring-2 focus:ring-netflix-red resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-netflix-red rounded hover:bg-red-600 transition font-medium"
            >
              Send Message
            </button>
          </form>
        )}
      </section>
      <section className="page-section mt-12 grid md:grid-cols-2 gap-6">
        <div className="glass-card rounded-lg p-6">
          <h3 className="font-semibold text-white mb-2">Email</h3>
          <a href="mailto:support@streamvault.com" className="text-netflix-red hover:underline">
            support@streamvault.com
          </a>
        </div>
        <div className="glass-card rounded-lg p-6">
          <h3 className="font-semibold text-white mb-2">Press</h3>
          <a href="mailto:press@streamvault.com" className="text-netflix-red hover:underline">
            press@streamvault.com
          </a>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
