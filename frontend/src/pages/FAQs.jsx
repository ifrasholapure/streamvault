/**
 * FAQs - Frequently asked questions
 */
import { useState } from 'react';
import PageLayout from '../components/PageLayout';

const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item glass-card">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition"
      >
        <span className="font-medium text-white">{question}</span>
        <span className="text-xl text-gray-400">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="faq-item-content text-gray-300 text-sm">
          {answer}
        </div>
      )}
    </div>
  );
};

const FAQs = () => (
  <PageLayout
    title="Frequently Asked Questions"
    subtitle="Quick answers to common questions"
  >
    <div className="space-y-3">
      <FAQItem
        question="What is StreamVault?"
        answer="StreamVault is a premium streaming service that offers thousands of movies and TV series. You can watch on any device with an internet connection, create multiple profiles, and enjoy features like Continue Watching and custom watchlists."
      />
      <FAQItem
        question="How much does StreamVault cost?"
        answer="We offer three plans: Basic ($9.99/month), Standard ($14.99/month), and Premium ($19.99/month). Each plan includes unlimited streaming, multiple profiles, and HD quality. Premium includes 4K where available."
      />
      <FAQItem
        question="Can I cancel anytime?"
        answer="Yes. You can cancel your subscription at any time from your account settings or through the Stripe customer portal. You'll retain access until the end of your billing period."
      />
      <FAQItem
        question="How many profiles can I create?"
        answer="Each account can have up to 5 profiles. You can set one or more as Kids profiles to restrict content to family-friendly titles."
      />
      <FAQItem
        question="Is there a free trial?"
        answer="We occasionally offer free trials for new subscribers. Check our homepage or subscription page for current promotions."
      />
      <FAQItem
        question="What devices can I use?"
        answer="StreamVault works on desktop browsers (Chrome, Firefox, Safari, Edge), and is optimized for mobile and tablet. We recommend a modern browser for the best experience."
      />
      <FAQItem
        question="Why is a video not playing?"
        answer="Ensure you have a stable internet connection (5+ Mbps for HD). Try refreshing the page or clearing your browser cache. Some content may require an active subscription. If issues persist, contact support."
      />
    </div>
  </PageLayout>
);

export default FAQs;
