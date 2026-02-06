import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, Zap } from 'lucide-react'

function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly')

  const plans = [
    {
      name: 'Free',
      price: 0,
      period: 'Forever',
      description: 'Perfect to get started',
      cta: 'Get Started',
      highlighted: false,
      features: [
        { text: 'Resume Analysis', included: true },
        { text: 'ATS Score Calculation', included: true },
        { text: '5 Analyses per month', included: true },
        { text: 'Basic Templates', included: true },
        { text: 'Cover Letter Generator', included: false },
        { text: 'Priority Support', included: false },
        { text: 'Advanced Analytics', included: false },
        { text: 'Custom Branding', included: false },
      ]
    },
    {
      name: 'Pro',
      price: billingPeriod === 'monthly' ? 9.99 : 99.99,
      period: billingPeriod === 'monthly' ? '/month' : '/year',
      description: 'For serious job seekers',
      cta: 'Upgrade Now',
      highlighted: true,
      features: [
        { text: 'Unlimited Analyses', included: true },
        { text: 'ATS Score Calculation', included: true },
        { text: 'All Templates', included: true },
        { text: 'Cover Letter Generator', included: true },
        { text: 'Interview Preparation', included: true },
        { text: 'Email Support', included: true },
        { text: 'Advanced Analytics', included: false },
        { text: 'Custom Branding', included: false },
      ]
    },
    {
      name: 'Premium',
      price: billingPeriod === 'monthly' ? 29.99 : 299.99,
      period: billingPeriod === 'monthly' ? '/month' : '/year',
      description: 'For career acceleration',
      cta: 'Upgrade Now',
      highlighted: false,
      features: [
        { text: 'Unlimited Everything', included: true },
        { text: 'Advanced ATS Optimization', included: true },
        { text: 'Custom Templates', included: true },
        { text: 'AI Interview Coach', included: true },
        { text: 'Career Path Planning', included: true },
        { text: 'Priority Support 24/7', included: true },
        { text: 'Advanced Analytics & Reports', included: true },
        { text: 'Personal Career Coach', included: true },
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-20 pt-20 pb-20"
    >
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="section-title">Simple, Transparent Pricing</h1>
          <p className="section-subtitle">Choose the plan that fits your needs</p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div variants={itemVariants} className="flex justify-center mb-12">
          <div className="inline-flex gap-4 p-2 bg-slate-800 rounded-lg">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-gradient-aura text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                billingPeriod === 'yearly'
                  ? 'bg-gradient-aura text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="text-xs ml-2 text-green-400">Save 17%</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div variants={containerVariants} className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`rounded-2xl p-8 transition-all ${
                plan.highlighted
                  ? 'glass border-2 border-indigo-500 shadow-glow-lg scale-105'
                  : 'card'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-aura text-white px-4 py-1 rounded-full text-xs font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">${plan.price.toFixed(2)}</span>
                  <span className="text-slate-400">{plan.period}</span>
                </div>
              </div>

              <button className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all ${
                plan.highlighted
                  ? 'btn-primary'
                  : 'btn-secondary'
              }`}>
                {plan.cta}
              </button>

              <div className="space-y-4">
                {plan.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check size={20} className="text-green-400 flex-shrink-0" />
                    ) : (
                      <X size={20} className="text-slate-600 flex-shrink-0" />
                    )}
                    <span className={feature.included ? 'text-white' : 'text-slate-500 line-through'}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* PayPal Integration Notice */}
        <motion.div variants={itemVariants} className="card text-center">
          <p className="text-slate-400 mb-4">🔒 Secure payment processing with PayPal</p>
          <p className="text-sm text-slate-500">All plans come with a 7-day free trial. No credit card required.</p>
        </motion.div>
      </section>

      {/* FAQ */}
      <motion.section variants={itemVariants} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Common Questions</h2>
        </div>

        <motion.div variants={containerVariants} className="space-y-4">
          {[
            { q: 'Can I change plans anytime?', a: 'Yes, upgrade or downgrade your plan at any time. Changes take effect immediately.' },
            { q: 'Do you offer refunds?', a: 'Yes, we offer a 30-day money-back guarantee if you\'re not satisfied.' },
            { q: 'Is there a contract?', a: 'No, all our plans are month-to-month. Cancel anytime without penalties.' },
            { q: 'Can I share my account?', a: 'Your account is for personal use only. Each user needs their own subscription.' },
          ].map((item, idx) => (
            <motion.div key={idx} variants={itemVariants} className="card">
              <h4 className="font-bold text-white mb-2">{item.q}</h4>
              <p className="text-slate-400 text-sm">{item.a}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* CTA Section */}
      <motion.section variants={itemVariants} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-12 text-center border-2 border-indigo-500/50">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-slate-400 mb-8">Join thousands of job seekers who have boosted their career success.</p>
          <button className="btn-primary">
            Get Started for Free
          </button>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default Pricing
