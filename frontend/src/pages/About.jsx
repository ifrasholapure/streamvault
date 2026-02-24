/**
 * About Us - Premium Redesigned Version
 */
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const About = () => (
  <PageLayout
    title="About StreamVault"
    subtitle="Your premium destination for movies and series"
  >
    <div className="space-y-16">

      {/* OUR STORY */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="glass-section"
      >
        <h2 className="section-title">Our Story</h2>
        <p className="section-text">
          StreamVault is a premium OTT streaming platform built for entertainment lovers.
          We bring you the best movies and TV series in one place, with a seamless viewing
          experience across all your devices.
        </p>
      </motion.section>

      {/* MISSION */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="glass-section"
      >
        <h2 className="section-title">Our Mission</h2>
        <p className="section-text">
          To provide high-quality streaming content with an intuitive, beautiful interface.
          We believe everyone deserves access to great entertainment, which is why we offer
          flexible subscription plans to fit every need.
        </p>
      </motion.section>

      {/* FEATURES */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glass-section"
      >
        <h2 className="section-title">What We Offer</h2>

        <div className="features-grid">
          {[
            "Thousands of movies and TV series",
            "Multiple profiles per account",
            "Kids-friendly profiles",
            "Continue watching across devices",
            "Custom watchlists & recommendations",
            "HD streaming on all plans"
          ].map((item, index) => (
            <div key={index} className="feature-card">
              {item}
            </div>
          ))}
        </div>
      </motion.section>

    </div>
  </PageLayout>
);

export default About;