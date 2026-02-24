/**
 * Press - Media and press information
 */
import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const Press = () => (
  <PageLayout title="Press" subtitle="News and media resources">
    
    <motion.section
      className="page-section press-card"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
    >
      <h2 className="section-title">Press Inquiries</h2>
      <p className="section-text">
        For press and media inquiries, contact us at
      </p>

      <a
        href="mailto:press@streamvault.com"
        className="press-email-btn"
      >
        press@streamvault.com
      </a>
    </motion.section>

    <motion.section
      className="page-section press-card"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      transition={{ delay: 0.2 }}
    >
      <h2 className="section-title">About StreamVault</h2>
      <p className="section-text">
        StreamVault is a premium OTT streaming platform offering thousands of movies and TV series.
        We combine cutting-edge technology with world-class entertainment to deliver seamless streaming experiences.
      </p>
    </motion.section>

  </PageLayout>
);

export default Press;