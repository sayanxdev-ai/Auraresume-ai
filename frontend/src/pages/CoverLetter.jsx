import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Download, RefreshCw, Sparkles } from 'lucide-react'

function CoverLetter() {
  const [formData, setFormData] = useState({
    jobRole: '',
    companyName: '',
    skills: '',
    experience: '',
    achievements: '',
  })
  const [generatedLetter, setGeneratedLetter] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = () => {
    setLoading(true)
    setTimeout(() => {
      const mockLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the ${formData.jobRole} position at ${formData.companyName}. With my background in ${formData.skills} and ${formData.experience} years of experience, I am confident that I can make a significant contribution to your team.

Throughout my career, I have developed expertise in ${formData.skills.split(',')[0]?.trim()}, enabling me to deliver results that exceed expectations. My achievement of ${formData.achievements || 'consistently delivering high-quality results'} demonstrates my commitment to excellence and professional growth.

I am particularly drawn to ${formData.companyName} because of your innovative approach and commitment to excellence in the industry. I am excited about the opportunity to bring my technical skills, problem-solving abilities, and passion for continuous learning to your organization.

I would welcome the opportunity to discuss how my background, skills, and enthusiasm can contribute to the success of your team. Thank you for considering my application.

Sincerely,
[Your Name]`
      
      setGeneratedLetter(mockLetter)
      setLoading(false)
    }, 1500)
  }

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
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="section-title">AI Cover Letter Generator</h1>
          <p className="section-subtitle">Create compelling cover letters in seconds</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <motion.div variants={itemVariants} className="card card-hover">
            <h2 className="text-2xl font-bold text-white mb-6">Your Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Job Role</label>
                <input
                  type="text"
                  placeholder="e.g., Senior React Developer"
                  value={formData.jobRole}
                  onChange={(e) => setFormData({...formData, jobRole: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Company Name</label>
                <input
                  type="text"
                  placeholder="e.g., Google, Netflix"
                  value={formData.companyName}
                  onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Your Skills (comma-separated)</label>
                <textarea
                  placeholder="e.g., React, Node.js, TypeScript"
                  rows="2"
                  value={formData.skills}
                  onChange={(e) => setFormData({...formData, skills: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Years of Experience</label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  placeholder="e.g., 5"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Key Achievement</label>
                <textarea
                  placeholder="e.g., Led a team that increased conversion by 40%"
                  rows="2"
                  value={formData.achievements}
                  onChange={(e) => setFormData({...formData, achievements: e.target.value})}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerate}
                disabled={!formData.jobRole || !formData.companyName || loading}
                className={`btn-primary w-full flex items-center justify-center gap-2 ${!formData.jobRole || !formData.companyName ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin">⚙️</div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Generate Cover Letter
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Preview Section */}
          <motion.div variants={itemVariants} className="card card-hover">
            <h2 className="text-2xl font-bold text-white mb-6">Preview</h2>
            
            {generatedLetter ? (
              <div className="space-y-4">
                <div className="bg-slate-800/50 rounded-lg p-6 max-h-96 overflow-y-auto">
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm">
                    {generatedLetter}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => navigator.clipboard.writeText(generatedLetter)}
                    className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm"
                  >
                    <Copy size={16} />
                    Copy
                  </button>
                  <button className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm">
                    <Download size={16} />
                    Download
                  </button>
                  <button
                    onClick={handleGenerate}
                    className="btn-secondary flex items-center justify-center gap-2 text-sm"
                  >
                    <RefreshCw size={16} />
                    Regenerate
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-96 flex items-center justify-center text-slate-400">
                <div className="text-center">
                  <p className="text-lg font-semibold mb-2">Fill out the form and click "Generate"</p>
                  <p className="text-sm">Your cover letter will appear here</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Tips Section */}
      <motion.section variants={itemVariants} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Cover Letter Tips</h2>
          <p className="section-subtitle">Make your cover letter stand out</p>
        </div>

        <motion.div variants={containerVariants} className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Be Specific', desc: 'Mention the specific role and company to show genuine interest' },
            { title: 'Show Enthusiasm', desc: 'Express your passion for the role and company culture' },
            { title: 'Use Keywords', desc: 'Include relevant keywords from the job description' },
            { title: 'Keep It Concise', desc: 'Keep your letter to 3-4 paragraphs' },
            { title: 'Proofread', desc: 'Check for grammar and spelling errors carefully' },
            { title: 'Call to Action', desc: 'End with a clear call to action and contact information' },
          ].map((tip, idx) => (
            <motion.div key={idx} variants={itemVariants} className="card">
              <p className="text-xl font-bold text-indigo-400 mb-2">💡 {tip.title}</p>
              <p className="text-slate-400">{tip.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </motion.div>
  )
}

export default CoverLetter
