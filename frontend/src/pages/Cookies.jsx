/**
 * Cookie Policy
 */

import React from "react";
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";
import "./Cookies.css";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function Cookies() {
  return (
    <PageLayout
      title="Cookie Policy"
      subtitle="Last updated: February 2025"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="cookies-wrapper"
      >
        <motion.section variants={item} className="cookies-card">
          <h2 className="cookies-title">🍪 What Are Cookies?</h2>
          <p className="cookies-text">
            Cookies are small text files stored on your device when you visit
            our website. They help us provide a better experience by remembering
            your preferences.
          </p>
        </motion.section>

        <motion.section variants={item} className="cookies-card">
          <h2 className="cookies-title">🔐 How We Use Cookies</h2>
          <p className="cookies-text">
            We use cookies for authentication (keeping you signed in),
            remembering your profile selection, and understanding how you use
            our service. We do not use cookies for third-party advertising.
          </p>
        </motion.section>

        <motion.section variants={item} className="cookies-card">
          <h2 className="cookies-title">⚙ Managing Cookies</h2>
          <p className="cookies-text">
            You can control cookies through your browser settings. Disabling
            certain cookies may affect your ability to use StreamVault.
          </p>
        </motion.section>
      </motion.div>
    </PageLayout>
  );
}

export default Cookies;