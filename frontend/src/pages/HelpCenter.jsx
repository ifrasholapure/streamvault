/**
 * Help Center - Premium Version
 */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageLayout from "../components/PageLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const HelpCenter = () => (
  <PageLayout title="Help Center" subtitle="Find answers and get support">

    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <h2 className="section-title">Getting Started</h2>

      <div className="faq-grid">
        <div className="faq-card">
          <h3>How do I create an account?</h3>
          <p>
            Click Get Started or Sign Up on our homepage.
            Enter your email and choose a password.
          </p>
        </div>

        <div className="faq-card">
          <h3>How do I subscribe?</h3>
          <p>
            After signing in, go to Profiles.
            Select a plan and complete payment via Stripe.
          </p>
        </div>
      </div>
    </motion.section>

    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="mt-16 text-center"
    >
      <h2 className="section-title">Need More Help?</h2>

      <Link
        to="/contact"
        className="contact-btn"
      >
        Contact Support
      </Link>
    </motion.section>

  </PageLayout>
);

export default HelpCenter;