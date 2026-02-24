/**
 * Privacy Policy
 */
import { motion } from "framer-motion";
import PageLayout from "../components/PageLayout";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect information you provide when creating an account, including email address and password. We also collect usage data such as watch history and preferences to improve your experience.",
  },
  {
    title: "How We Use Your Data",
    content:
      "We use your information to provide our services, process payments, personalize content, and communicate with you. We do not sell your personal data to third parties.",
  },
  {
    title: "Data Security",
    content:
      "We implement industry-standard security measures including encryption and secure authentication to protect your data.",
  },
  {
    title: "Contact",
    content:
      "For privacy-related questions, contact us at privacy@streamvault.com.",
  },
];

const Privacy = () => (
  <PageLayout title="Privacy Policy" subtitle="Last updated: February 2025">
    {sections.map((section, index) => (
      <motion.section
        key={index}
        className="privacy-card"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={index}
      >
        <h2 className="privacy-title">{section.title}</h2>
        <p className="privacy-text">{section.content}</p>
      </motion.section>
    ))}
  </PageLayout>
);

export default Privacy;