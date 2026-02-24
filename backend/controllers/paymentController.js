/**
 * Payment Controller - Stripe subscription handling
 */
import Stripe from 'stripe';
import User from '../models/User.js';
import Subscription from '../models/Subscription.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

const PRICE_IDS = {
  basic: process.env.STRIPE_BASIC_PRICE_ID || 'price_basic',
  standard: process.env.STRIPE_STANDARD_PRICE_ID || 'price_standard',
  premium: process.env.STRIPE_PREMIUM_PRICE_ID || 'price_premium'
};

// @desc    Create checkout session
export const createCheckoutSession = async (req, res) => {
  try {
    const { plan } = req.body; // basic | standard | premium
    const priceId = PRICE_IDS[plan];

    if (!priceId || !['basic', 'standard', 'premium'].includes(plan)) {
      return res.status(400).json({ success: false, message: 'Invalid plan' });
    }

    let user = await User.findById(req.user.id);
    let customerId = user.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { userId: user._id.toString() }
      });
      customerId = customer.id;
      user.stripeCustomerId = customerId;
      await user.save();
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`,
      metadata: { userId: user._id.toString(), plan }
    });

    res.json({ success: true, url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create customer portal session (manage subscription)
export const createPortalSession = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user.stripeCustomerId) {
      return res.status(400).json({ success: false, message: 'No subscription found' });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${process.env.FRONTEND_URL}/profiles`
    });

    res.json({ success: true, url: session.url });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Webhook for Stripe events
export const webhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object;
      const userId = session.metadata?.userId;
      const plan = session.metadata?.plan;

      if (userId && plan) {
        const sub = await stripe.subscriptions.list({ customer: session.customer, status: 'active' });
        const subscription = sub.data[0];
        const periodEnd = new Date(subscription.current_period_end * 1000);

        await User.findByIdAndUpdate(userId, {
          subscriptionStatus: 'active',
          subscriptionPlan: plan,
          subscriptionEndDate: periodEnd
        });

        await Subscription.create({
          user: userId,
          stripeSubscriptionId: subscription.id,
          plan,
          status: 'active',
          currentPeriodEnd: periodEnd
        });
      }
      break;
    }
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const subscription = event.data.object;
      const subs = await Subscription.find({ stripeSubscriptionId: subscription.id });
      for (const sub of subs) {
        const status = subscription.status === 'active' ? 'active' : 'cancelled';
        await User.findByIdAndUpdate(sub.user, {
          subscriptionStatus: status,
          subscriptionPlan: status === 'active' ? sub.plan : null,
          subscriptionEndDate: status === 'active' ? new Date(subscription.current_period_end * 1000) : null
        });
        await Subscription.updateOne({ _id: sub._id }, { status });
      }
      break;
    }
    default:
      break;
  }

  res.json({ received: true });
};

// @desc    Get subscription status
export const getSubscriptionStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('subscriptionStatus subscriptionPlan subscriptionEndDate');
    res.json({
      success: true,
      subscription: {
        status: user.subscriptionStatus,
        plan: user.subscriptionPlan,
        endDate: user.subscriptionEndDate
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
