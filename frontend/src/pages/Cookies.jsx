/**
 * Cookie Policy
 */
import PageLayout from '../components/PageLayout';

const Cookies = () => (
  <PageLayout title="Cookie Policy" subtitle="Last updated: February 2025">
    <section className="page-section">
      <h2 className="text-xl font-semibold text-white mb-4">What Are Cookies</h2>
      <p>
        Cookies are small text files stored on your device when you visit our website.
        They help us provide a better experience by remembering your preferences.
      </p>
    </section>
    <section className="page-section">
      <h2 className="text-xl font-semibold text-white mb-4">How We Use Cookies</h2>
      <p>
        We use cookies for authentication (keeping you signed in), remembering your profile
        selection, and understanding how you use our service. We do not use cookies for
        third-party advertising.
      </p>
    </section>
    <section className="page-section">
      <h2 className="text-xl font-semibold text-white mb-4">Managing Cookies</h2>
      <p>
        You can control cookies through your browser settings. Disabling certain cookies
        may affect your ability to use StreamVault.
      </p>
    </section>
  </PageLayout>
);

export default Cookies;
