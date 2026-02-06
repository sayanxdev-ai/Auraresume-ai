import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, AlertCircle, TrendingUp, Zap, BookOpen } from 'lucide-react'
import CountUp from 'react-countup'
import { Link } from 'react-router-dom'

function ResumeAnalysisResult({ results }) {
  const [expandedSections, setExpandedSections] = useState({
    missing: false,
    suggested: false,
    projects: false,
  })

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

  const StatCard = ({ icon: Icon, label, value, color = 'indigo', isPercentage = false }) => (
    <motion.div variants={itemVariants} className="card card-hover">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium">{label}</p>
          <p className={`text-3xl font-bold mt-2 ${color === 'green' ? 'text-green-400' : 'text-indigo-400'}`}>
            <CountUp start={0} end={value} duration={2} />
            {isPercentage && '%'}
          </p>
        </div>
        <div className={`w-14 h-14 rounded-lg bg-${color}-500/20 flex items-center justify-center`}>
          <Icon className={`text-${color}-400`} size={24} />
        </div>
      </div>
    </motion.div>
  )

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20"
    >
      <motion.div variants={itemVariants} className="text-center mb-12">
        <h2 className="section-title">Your Resume Analysis</h2>
        <p className="section-subtitle">Detailed insights for {results.jobTitle || 'your target role'}</p>
      </motion.div>

      {/* Score Cards */}
      <motion.div variants={containerVariants} className="grid md:grid-cols-3 gap-6 mb-12">
        <StatCard icon={TrendingUp} label="ATS Score" value={results.atsScore} isPercentage={true} />
        <StatCard icon={Zap} label="Skills Match" value={results.skillsMatch} isPercentage={true} color="purple" />
        <StatCard icon={AlertCircle} label="Resume Quality" value={results.resumeQuality === 'Good' ? 85 : 60} isPercentage={true} color="green" />
      </motion.div>

      {/* Matched Skills */}
      <motion.div variants={itemVariants} className="card mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="text-green-400" size={20} />
          <h3 className="text-xl font-bold text-white">Matched Skills</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {results.matchedSkills?.map((skill, idx) => (
            <span key={idx} className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium border border-green-500/50">
              ✓ {skill}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Missing Skills */}
      <motion.div variants={itemVariants} className="card mb-8">
        <button
          onClick={() =>
            setExpandedSections({ ...expandedSections, missing: !expandedSections.missing })
          }
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="text-red-400" size={20} />
            <h3 className="text-xl font-bold text-white">Missing Skills</h3>
            <span className="ml-2 text-sm text-slate-400">({results.missingSkills?.length || 0})</span>
          </div>
          <ChevronDown
            size={20}
            className={`transition-transform ${expandedSections.missing ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedSections.missing && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-slate-700">
            <div className="flex flex-wrap gap-2">
              {results.missingSkills?.map((skill, idx) => (
                <span key={idx} className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm font-medium border border-red-500/50">
                  ✗ {skill}
                </span>
              ))}
            </div>
            <Link to="/pricing" className="btn-primary mt-4 w-full inline-flex items-center justify-center">
              Learn Missing Skills
            </Link>
          </motion.div>
        )}
      </motion.div>

      {/* Suggested Skills */}
      <motion.div variants={itemVariants} className="card mb-8">
        <button
          onClick={() =>
            setExpandedSections({ ...expandedSections, suggested: !expandedSections.suggested })
          }
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <TrendingUp className="text-amber-400" size={20} />
            <h3 className="text-xl font-bold text-white">Suggested High-Demand Skills</h3>
          </div>
          <ChevronDown
            size={20}
            className={`transition-transform ${expandedSections.suggested ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedSections.suggested && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-slate-700">
            <div className="flex flex-wrap gap-2 mb-4">
              {results.suggestedSkills?.map((skill, idx) => (
                <span key={idx} className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-lg text-sm font-medium border border-amber-500/50">
                  ⭐ {skill}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Project Suggestions */}
      <motion.div variants={itemVariants} className="card mb-8">
        <button
          onClick={() =>
            setExpandedSections({ ...expandedSections, projects: !expandedSections.projects })
          }
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="text-cyan-400" size={20} />
            <h3 className="text-xl font-bold text-white">Suggested Projects</h3>
          </div>
          <ChevronDown
            size={20}
            className={`transition-transform ${expandedSections.projects ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedSections.projects && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-slate-700 space-y-3">
            {results.projectSuggestions?.map((project, idx) => (
              <div key={idx} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-white font-medium">• {project}</p>
              </div>
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Action Buttons */}
      <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4">
        <Link to="/resume" className="btn-primary flex items-center justify-center gap-2">
          📄 Improve Template
        </Link>
        <button className="btn-secondary flex items-center justify-center gap-2">
          📚 Recommended Courses
        </button>
      </motion.div>
    </motion.section>
  )
}

export default ResumeAnalysisResult
