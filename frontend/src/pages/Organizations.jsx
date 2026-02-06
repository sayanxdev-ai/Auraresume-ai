import React from 'react'
import { motion } from 'framer-motion'
import { Users, TrendingUp, Zap, Shield } from 'lucide-react'

function Organizations() {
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
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="section-title">Hire Better Talent with AuraResume</h1>
          <p className="section-subtitle">Enterprise recruiting solution for organizations of all sizes</p>
        </motion.div>

        <motion.div variants={itemVariants} className="glass rounded-2xl p-12 text-center border-2 border-indigo-500/50 mb-20">
          <p className="text-xl text-slate-300 mb-8">
            Streamline your hiring process with intelligent resume parsing and candidate matching.
          </p>
          <button className="btn-primary">
            Schedule Demo
          </button>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="section-title">Enterprise Features</h2>
          <p className="section-subtitle">Powerful tools designed for your recruiting team</p>
        </motion.div>

        <motion.div variants={containerVariants} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Users, title: 'Bulk Resume Analysis', desc: 'Analyze hundreds of resumes simultaneously' },
            { icon: TrendingUp, title: 'Advanced Analytics', desc: 'Get insights into your hiring pipeline' },
            { icon: Zap, title: 'Automated Screening', desc: 'Pre-screen candidates automatically' },
            { icon: Shield, title: 'Data Security', desc: 'Enterprise-grade security and compliance' },
          ].map((feature, idx) => (
            <motion.div key={idx} variants={itemVariants} className="card card-hover">
              <feature.icon className="text-indigo-400 mb-4" size={32} />
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="section-title">Enterprise Pricing</h2>
          <p className="section-subtitle">Custom pricing based on your organization's needs</p>
        </motion.div>

        <motion.div variants={itemVariants} className="card text-center">
          <p className="text-lg text-slate-300 mb-6">
            Contact our sales team for customized enterprise solutions
          </p>
          <button className="btn-primary">
            Contact Sales Team
          </button>
        </motion.div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="section-title">Why Organizations Choose AuraResume</h2>
        </motion.div>

        <motion.div variants={containerVariants} className="grid md:grid-cols-2 gap-8">
          {[
            { title: '75% Faster Hiring', desc: 'Reduce time-to-hire with intelligent candidate screening' },
            { title: '40% Cost Reduction', desc: 'Eliminate manual resume review and reduce hiring costs' },
            { title: 'Better Quality Hires', desc: 'Find the best candidates for your team' },
            { title: '24/7 Support', desc: 'Dedicated support team for your organization' },
          ].map((benefit, idx) => (
            <motion.div key={idx} variants={itemVariants} className="card">
              <h3 className="text-2xl font-bold text-indigo-400 mb-2">{benefit.title}</h3>
              <p className="text-slate-400">{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <motion.section variants={itemVariants} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-12 text-center border-2 border-indigo-500/50">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to transform your recruitment?</h2>
          <p className="text-slate-400 mb-8">Let's discuss how AuraResume can help your organization hire better talent faster.</p>
          <button className="btn-primary">
            Get Started Today
          </button>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default Organizations
