/**
 * PageLayout - Shared layout for static pages (About, Careers, etc.)
 */
import { motion } from 'framer-motion';

const PageLayout = ({ title, subtitle, children, imageUrl }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-24 pb-20 px-4 md:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {imageUrl && (
          <div className="mb-8 rounded-lg overflow-hidden img-container img-container--landscape">
            <img
              src={imageUrl}
              alt=""
              className="img-responsive img-hero w-full"
            />
          </div>
        )}
        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{title}</h1>
          {subtitle && <p className="text-gray-400 text-lg">{subtitle}</p>}
        </header>
        <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-6">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

export default PageLayout;
