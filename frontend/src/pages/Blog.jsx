import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight, Search } from 'lucide-react'

function Blog() {
  const articles = [
    {
      id: 1,
      title: 'How to Optimize Your Resume for ATS Systems',
      excerpt: 'Learn the secrets to passing automated resume screening systems and getting your application noticed by recruiters.',
      image: '📄',
      category: 'Resume Tips',
      date: 'Feb 6, 2026',
      author: 'John Doe',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Top 10 Skills Employers Are Looking For in 2026',
      excerpt: 'Discover the most in-demand skills across different industries and how to highlight them on your resume.',
      image: '💼',
      category: 'Career Guide',
      date: 'Feb 5, 2026',
      author: 'Sarah Smith',
      readTime: '8 min read'
    },
    {
      id: 3,
      title: 'The Art of Writing a Compelling Cover Letter',
      excerpt: 'Master the techniques of writing cover letters that capture recruiters\' attention and land interviews.',
      image: '✍️',
      category: 'Career Guide',
      date: 'Feb 4, 2026',
      author: 'Mike Johnson',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Interview Preparation: Technical Rounds Decoded',
      excerpt: 'Complete guide to preparing for technical interviews including common questions and problem-solving strategies.',
      image: '🎯',
      category: 'Interview Tips',
      date: 'Feb 3, 2026',
      author: 'Emily Davis',
      readTime: '10 min read'
    },
    {
      id: 5,
      title: 'Building Projects That Impress Recruiters',
      excerpt: 'Learn what makes a portfolio project stand out and how to showcase your work effectively to potential employers.',
      image: '🚀',
      category: 'Portfolio Tips',
      date: 'Feb 2, 2026',
      author: 'Alex Chen',
      readTime: '7 min read'
    },
    {
      id: 6,
      title: 'Salary Negotiation: Getting What You Deserve',
      excerpt: 'Proven strategies and tactics for negotiating your salary and benefits during the job offer stage.',
      image: '💰',
      category: 'Career Guide',
      date: 'Feb 1, 2026',
      author: 'Lisa Brown',
      readTime: '9 min read'
    },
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
          <h1 className="section-title">Career Resources & Tips</h1>
          <p className="section-subtitle">Learn strategies to land your dream job</p>
        </motion.div>

        {/* Featured Article */}
        <motion.div variants={itemVariants} className="card card-hover mb-12 md:grid md:grid-cols-2 gap-8 items-center">
          <div className="text-6xl flex items-center justify-center h-64 md:h-auto rounded-lg bg-gradient-aura">
            📄
          </div>
          <div>
            <span className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-xs font-bold mb-4">
              FEATURED
            </span>
            <h2 className="text-3xl font-bold text-white mb-4">How AI is Transforming Resume Screening</h2>
            <p className="text-slate-400 mb-4">Discover how artificial intelligence is changing the recruitment landscape and what it means for your job search strategy.</p>
            <div className="flex items-center gap-4 text-slate-400 text-sm mb-6">
              <span>Feb 6, 2026</span>
              <span>•</span>
              <span>12 min read</span>
            </div>
            <button className="btn-primary flex items-center gap-2">
              Read Article
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* Articles Grid */}
        <motion.div variants={containerVariants} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => (
            <motion.div key={article.id} variants={itemVariants} className="card card-hover group cursor-pointer">
              <div className="h-40 rounded-lg bg-gradient-aura flex items-center justify-center text-5xl mb-4 group-hover:scale-105 transition-transform">
                {article.image}
              </div>
              <span className="inline-block px-3 py-1 bg-slate-800 text-indigo-400 rounded-full text-xs font-bold mb-3">
                {article.category}
              </span>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                {article.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-700 pt-4">
                <div className="flex items-center gap-2">
                  <User size={14} />
                  {article.author}
                </div>
                <span>{article.readTime}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More */}
        <motion.div variants={itemVariants} className="text-center mt-12">
          <button className="btn-secondary">
            Load More Articles
          </button>
        </motion.div>
      </section>

      {/* Newsletter CTA */}
      <motion.section variants={itemVariants} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-8 md:p-12 border border-indigo-500/20">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
            Subscribe to Our Career Newsletter
          </h2>
          <p className="text-slate-400 text-center mb-6">
            Get weekly tips, job search strategies, and exclusive resources delivered to your inbox.
          </p>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1"
            />
            <button className="btn-primary px-6">Subscribe</button>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default Blog
