import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const footerLinks = [
    {
      title: 'Product',
      links: [
        { label: 'Resume Templates', path: '/resume' },
        { label: 'Cover Letter', path: '/cover-letter' },
        { label: 'Pricing', path: '/pricing' },
        { label: 'Blog', path: '/blog' },
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'For Organizations', path: '/organizations' },
        { label: 'FAQ', path: '/#faq' },
        { label: 'Privacy Policy', path: '#' },
        { label: 'Terms & Conditions', path: '#' },
      ]
    }
  ]

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="glass border-t border-slate-700 mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <h3 className="gradient-text font-bold text-lg mb-4">AuraResume AI</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              The AI-powered platform for intelligent resume scanning and smart job matching.
            </p>
          </motion.div>

          {/* Links */}
          {footerLinks.map((group, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <h4 className="font-semibold text-white mb-4">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-slate-400 hover:text-white transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Connect */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: Github, link: '#' },
                { icon: Linkedin, link: '#' },
                { icon: Twitter, link: '#' },
                { icon: Mail, link: '#' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white hover:shadow-glow transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2026 AuraResume AI. All rights reserved.
            </p>
            <p className="text-slate-400 text-sm">
              Built with ❤️ for job seekers worldwide
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer
