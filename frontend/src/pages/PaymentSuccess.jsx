/**
 * Payment Success - After Stripe checkout
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-lg p-8 max-w-md text-center"
      >
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-2xl font-bold mb-2">Payment Successful!</h1>
        <p className="text-gray-400 mb-6">Your subscription is now active. Enjoy unlimited streaming.</p>
        <Link to="/profiles" className="inline-block px-6 py-3 bg-netflix-red rounded hover:bg-red-600">
          Continue to Profiles
        </Link>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;
