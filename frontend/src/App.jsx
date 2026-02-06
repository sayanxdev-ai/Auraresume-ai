import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ResumeTemplates from './pages/ResumeTemplates'
import CoverLetter from './pages/CoverLetter'
import Pricing from './pages/Pricing'
import Blog from './pages/Blog'
import Organizations from './pages/Organizations'
import Auth from './pages/Auth'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-dark flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/resume" element={<ResumeTemplates />} />
              <Route path="/cover-letter" element={<CoverLetter />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/organizations" element={<Organizations />} />
              <Route path="/auth" element={<Auth />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
