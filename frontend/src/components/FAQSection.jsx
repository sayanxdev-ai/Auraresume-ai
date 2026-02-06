import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

function FAQSection() {
  const [expandedId, setExpandedId] = useState(null)

  const faqs = [
    {
      id: 1,
      question: 'How does AuraResume analyze my resume?',
      answer: 'We use advanced AI and NLP technology to extract information from your resume including skills, experience, education, and projects. Then we compare them with your target job requirements to provide detailed insights.'
    },
    {
      id: 2,
      question: 'What file formats do you support?',
      answer: 'We support PDF and DOCX formats. Maximum file size is 2MB. Make sure your resume is properly formatted for best results.'
    },
    {
      id: 3,
      question: 'Is my resume data secure?',
      answer: 'Yes! Your privacy is guaranteed. We do not store, share, or use your resume data for any purpose other than analysis. Your information is processed in real-time and immediately deleted.'
    },
    {
      id: 4,
      question: 'What is an ATS score?',
      answer: 'ATS (Applicant Tracking System) score measures how well your resume is optimized for automated screening systems used by recruiters. A higher score means your resume is more likely to pass initial screenings.'
    },
    {
      id: 5,
      question: 'Can I use the tool multiple times?',
      answer: 'Yes! Our free tier allows you to analyze multiple resumes. Premium plans offer advanced features like cover letter generation and interview preparation materials.'
    },
    {
      id: 6,
      question: 'How accurate is the resume analysis?',
      answer: 'Our AI model is trained on millions of successful resumes and job descriptions. Accuracy varies based on resume quality and formatting, but we typically achieve 85-95% accuracy in skill detection and matching.'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="text-center mb-12">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Got questions? We have answers.</p>
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="space-y-4">
        {faqs.map((faq) => (
          <motion.div
            key={faq.id}
            variants={itemVariants}
            className="card"
            onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
          >
            <button className="w-full flex items-center justify-between text-left">
              <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
              <ChevronDown
                size={20}
                className={`flex-shrink-0 transition-transform ${expandedId === faq.id ? 'rotate-180' : ''}`}
              />
            </button>

            {expandedId === faq.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-slate-700"
              >
                <p className="text-slate-400">{faq.answer}</p>
              </motion.div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default FAQSection
