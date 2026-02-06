import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Download, Plus, Filter } from 'lucide-react'
import { Link } from 'react-router-dom'

function ResumeTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [filter, setFilter] = useState('all')

  const templates = [
    {
      id: 1,
      name: 'Tech',
      color: 'from-blue-500 to-cyan-500',
      image: '💻',
      description: 'Modern design perfect for software engineers and tech professionals',
      category: 'modern',
      features: ['Clean layout', 'Code blocks', 'Tech-focused']
    },
    {
      id: 2,
      name: 'Corporate',
      color: 'from-purple-500 to-pink-500',
      image: '💼',
      description: 'Professional and traditional design for corporate roles',
      category: 'professional',
      features: ['Traditional', 'Formal', 'Executive-ready']
    },
    {
      id: 3,
      name: 'Minimal',
      color: 'from-gray-500 to-slate-500',
      image: '📄',
      description: 'Clean and minimalist design with maximum readability',
      category: 'minimal',
      features: ['Minimal', 'ATS-friendly', 'Simple']
    },
    {
      id: 4,
      name: 'Creative',
      color: 'from-orange-500 to-red-500',
      image: '🎨',
      description: 'Bold and creative design for designers and creatives',
      category: 'creative',
      features: ['Creative', 'Colorful', 'Artistic']
    },
    {
      id: 5,
      name: 'Fresher',
      color: 'from-green-500 to-emerald-500',
      image: '🌟',
      description: 'Perfect for fresh graduates and entry-level professionals',
      category: 'entry',
      features: ['Beginner-friendly', 'Clean', 'Achievement-focused']
    },
    {
      id: 6,
      name: 'Executive',
      color: 'from-red-500 to-orange-500',
      image: '👔',
      description: 'Premium design for senior leadership and executives',
      category: 'professional',
      features: ['Premium', 'Executive', 'Leadership']
    },
  ]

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

  const categories = [
    { id: 'all', label: 'All Templates' },
    { id: 'modern', label: 'Modern' },
    { id: 'professional', label: 'Professional' },
    { id: 'minimal', label: 'Minimal' },
    { id: 'creative', label: 'Creative' },
    { id: 'entry', label: 'Entry Level' },
  ]

  const filteredTemplates = filter === 'all' ? templates : templates.filter(t => t.category === filter)

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-20 pt-20 pb-20"
    >
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="section-title">Professional Resume Templates</h1>
          <p className="section-subtitle">Choose from our collection of ATS-optimized templates</p>
        </motion.div>

        {/* Filter */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === cat.id
                  ? 'bg-gradient-aura text-white shadow-glow'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Templates Grid */}
        <motion.div variants={containerVariants} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map(template => (
            <motion.div
              key={template.id}
              variants={itemVariants}
              className="card card-hover group"
              onClick={() => setSelectedTemplate(template)}
            >
              {/* Template Preview */}
              <div className={`w-full h-48 bg-gradient-to-br ${template.color} rounded-lg mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform`}>
                {template.image}
              </div>

              {/* Template Info */}
              <h3 className="text-xl font-bold text-white mb-2">{template.name}</h3>
              <p className="text-slate-400 text-sm mb-4">{template.description}</p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {template.features.map((feature, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded">
                    {feature}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedTemplate(template); }}
                  className="flex-1 btn-primary text-sm"
                >
                  <Eye size={16} className="inline mr-2" />
                  Preview
                </button>
                <Link to="/auth" className="flex-1 btn-secondary text-sm inline-flex items-center justify-center">
                  <Plus size={16} className="inline mr-2" />
                  Use
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Template Detail Modal */}
      {selectedTemplate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedTemplate(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">{selectedTemplate.name} Template</h2>
                <p className="text-slate-400 mt-2">{selectedTemplate.description}</p>
              </div>
              <button
                onClick={() => setSelectedTemplate(null)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className={`w-full h-64 bg-gradient-to-br ${selectedTemplate.color} rounded-lg mb-6 flex items-center justify-center text-8xl`}>
              {selectedTemplate.image}
            </div>

            <div className="space-y-4 mb-6">
              <h3 className="text-lg font-semibold text-white">Features</h3>
              <ul className="space-y-2">
                {selectedTemplate.features.map((feature, idx) => (
                  <li key={idx} className="text-slate-300 flex items-center gap-2">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                <Download size={18} />
                Download Template
              </button>
              <button className="btn-secondary flex-1">
                Edit Online
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* CTA Section */}
      <motion.section variants={itemVariants} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to create your perfect resume?</h2>
          <p className="text-slate-400 mb-8">Choose a template and start building your resume with our powerful editor.</p>
          <Link to="/auth" className="btn-primary inline-block">
            Get Started Now
          </Link>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default ResumeTemplates
