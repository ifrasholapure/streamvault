/**
 * Careers - Job opportunities
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut"
    }
  })
};

const Careers = () => (
  <PageLayout
    title="Careers"
    subtitle="Join our team and help shape the future of streaming"
  >
    <motion.section
      className="page-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={0}
    >
      <h2 className="section-title">Work With Us</h2>
      <p className="section-text">
        At StreamVault, we're always looking for talented individuals who are passionate about
        technology and entertainment.
      </p>
    </motion.section>

    <section className="page-section">
      <h2 className="section-title">Open Positions</h2>

      <div className="space-y-6">
        {[
          {
            title: "Senior Frontend Developer",
            dept: "Engineering • Remote / Hybrid",
            desc: "Build beautiful, performant React applications for millions of users.",
            role: "frontend"
          },
          {
            title: "Backend Engineer",
            dept: "Engineering • Remote / Hybrid",
            desc: "Design and scale our API and video delivery infrastructure.",
            role: "backend"
          },
          {
            title: "Content Coordinator",
            dept: "Content • Hybrid",
            desc: "Curate and manage our movie and series catalog.",
            role: "content"
          }
        ].map((job, index) => (
          <motion.div
            key={job.role}
            className="career-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={index + 1}
            whileHover={{ scale: 1.04 }}
          >
            <h3 className="career-title">{job.title}</h3>
            <p className="career-dept">{job.dept}</p>
            <p className="career-desc">{job.desc}</p>
            <Link
              to={`/contact?role=${job.role}`}
              className="career-link"
            >
              Apply Now →
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Careers;