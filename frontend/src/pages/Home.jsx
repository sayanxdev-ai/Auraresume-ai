import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, CheckCircle, AlertCircle, ArrowRight, Sparkles } from 'lucide-react'
import ResumeAnalysisResult from '../components/ResumeAnalysisResult'
import FAQSection from '../components/FAQSection'

function Home() {
  const [uploadedFile, setUploadedFile] = useState(null)
  const [analysisResults, setAnalysisResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [jobTitle, setJobTitle] = useState('')
  const [requiredSkills, setRequiredSkills] = useState('')
  const [experienceLevel, setExperienceLevel] = useState('mid-level')
  const [targetRole, setTargetRole] = useState('software-engineer')

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxSize: 2 * 1024 * 1024,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        setUploadedFile(acceptedFiles[0])
      }
    },
  })

  const handleAnalyze = async () => {
    if (!uploadedFile) {
      alert('Please upload a resume first')
      return
    }

    setLoading(true)
    
    // Simulate analysis with mock data
    setTimeout(() => {
      const mockResults = {
        atsScore: 78,
        skillsMatch: 65,
        missingSkills: ['Docker', 'Kubernetes', 'AWS'],
        suggestedSkills: ['GraphQL', 'TypeScript', 'CI/CD'],
        projectSuggestions: [
          'Build a microservices architecture project',
          'Create a cloud-native application',
          'Contribute to open-source DevOps tools'
        ],
        resumeQuality: 'Good',
        grammarIssues: 2,
        contentIssues: 3,
        matchedSkills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Git'],
        jobTitle: jobTitle || 'Software Engineer',
        experienceLevel: experienceLevel,
      }
      setAnalysisResults(mockResults)
      setLoading(false)
    }, 2000)
  }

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
          <div className="inline-flex items-center gap-2 bg-dblue/30 text-indigo-400 px-4 py-2 rounded-full mb-6 border border-indigo-500/20">
            <Sparkles size={16} />
            <span className="text-sm font-semibold">AI-Powered Analysis</span>
          </div>
          <h1 className="section-title">Is Your Resume Good Enough?</h1>
          <p className="section-subtitle">
            Get instant AI-powered analysis of your resume. Match with job requirements and boost your ATS score.
          </p>
        </motion.div>

        {/* Main Content - Two Columns */}
        <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Upload Section */}
          <div className="card card-hover">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Upload Resume</h2>
              <p className="text-slate-400">PDF or DOCX only • Max 2MB</p>
            </div>

            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                isDragActive
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : 'border-slate-600 hover:border-indigo-500'
              }`}
            >
              <input {...getInputProps()} />
              {uploadedFile ? (
                <div className="flex items-center justify-center gap-3 text-green-400">
                  <CheckCircle size={32} />
                  <div className="text-left">
                    <p className="font-semibold">{uploadedFile.name}</p>
                    <p className="text-xs text-slate-400">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                      <Upload size={32} className="text-indigo-400" />
                    </div>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Drag & drop your resume</p>
                    <p className="text-slate-400 text-sm">or click to browse</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <span className="w-4 h-4 flex items-center justify-center bg-indigo-500 rounded-full text-white text-xs font-bold">✓</span>
                Privacy Guaranteed - Your data is never stored
              </p>
            </div>
          </div>

          {/* Job Targeting Section */}
          <div className="card card-hover">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Target Role</h2>
              <p className="text-slate-400">Tell us about your target position</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g., Full Stack Developer"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Target Role</label>
                <select value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
                  <option value="software-engineer">Software Engineer</option>
                  <option value="frontend-developer">Frontend Developer</option>
                  <option value="backend-developer">Backend Developer</option>
                  <option value="full-stack">Full Stack Developer</option>
                  <option value="devops">DevOps Engineer</option>
                  <option value="data-scientist">Data Scientist</option>
                  <option value="product-manager">Product Manager</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Experience Level</label>
                <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)}>
                  <option value="entry-level">Entry Level (0-2 years)</option>
                  <option value="mid-level">Mid Level (2-5 years)</option>
                  <option value="senior">Senior (5-10 years)</option>
                  <option value="lead">Lead (10+ years)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Required Skills (comma-separated)</label>
                <textarea
                  placeholder="e.g., React, Node.js, MongoDB, AWS"
                  rows="3"
                  value={requiredSkills}
                  onChange={(e) => setRequiredSkills(e.target.value)}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAnalyze}
                disabled={loading}
                className={`btn-primary w-full flex items-center justify-center gap-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin">⚙️</div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Analyze Resume
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Results Section */}
      {analysisResults && (
        <ResumeAnalysisResult results={analysisResults} />
      )}

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="section-title">Why Use AuraResume?</h2>
          <p className="section-subtitle">Intelligent features designed to boost your hiring success</p>
        </motion.div>

        <motion.div variants={containerVariants} className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🤖',
              title: 'AI-Powered Analysis',
              desc: 'Advanced NLP to extract and analyze your resume content',
            },
            {
              icon: '📊',
              title: 'ATS Optimization',
              desc: 'Improve your Applicant Tracking System score instantly',
            },
            {
              icon: '🎯',
              title: 'Skill Matching',
              desc: 'Compare your skills with job requirements',
            },
            {
              icon: '📈',
              title: 'Improvement Suggestions',
              desc: 'Get actionable recommendations to strengthen your resume',
            },
            {
              icon: '📚',
              title: 'Course Recommendations',
              desc: 'Discover courses to learn missing in-demand skills',
            },
            {
              icon: '🚀',
              title: 'Interview Ready',
              desc: 'Prepare for interviews with targeted resources',
            },
          ].map((feature, idx) => (
            <motion.div key={idx} variants={itemVariants} className="card card-hover">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <motion.section variants={itemVariants} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-8 md:p-12 text-center border border-indigo-500/20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Upload your resume now and get instant AI-powered analysis. Plus, explore premium features and career resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth" className="btn-primary text-center">
              Get Started Free
            </Link>
            <Link to="/pricing" className="btn-secondary text-center">
              View Pricing
            </Link>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <FAQSection />
    </motion.div>
  )
}

export default Home
