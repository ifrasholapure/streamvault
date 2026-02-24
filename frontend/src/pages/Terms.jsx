/**
 * Terms of Service
 */
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

const Terms = () => (
  <PageLayout title="Terms of Service" subtitle="Last updated: February 2025">
    
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >

      <motion.section variants={item} className="terms-card">
        <h2 className="terms-title">Acceptance of Terms</h2>
        <p className="terms-text">
          By using StreamVault, you agree to these Terms of Service. If you do not agree,
          please do not use our service.
        </p>
      </motion.section>

      <motion.section variants={item} className="terms-card">
        <h2 className="terms-title">Service Description</h2>
        <p className="terms-text">
          StreamVault provides streaming access to movies and TV series. Content availability
          may change. Subscription fees are billed monthly in advance.
        </p>
      </motion.section>

      <motion.section variants={item} className="terms-card">
        <h2 className="terms-title">User Conduct</h2>
        <p className="terms-text">
          You agree not to share your account credentials, circumvent any security measures,
          or use the service for any illegal purpose. We reserve the right to terminate
          accounts that violate these terms.
        </p>
      </motion.section>

      <motion.section variants={item} className="terms-card">
        <h2 className="terms-title">Contact</h2>
        <p className="terms-text">
          For questions about these terms, contact us at legal@streamvault.com.
        </p>
      </motion.section>

    </motion.div>
  </PageLayout>
);

export default Terms;