import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/library?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const features = [
    {
      icon: '📚',
      title: 'Comprehensive Library',
      description: 'Access thousands of medical topics, procedures, and clinical guidelines'
    },
    {
      icon: '🔍',
      title: 'Smart Search',
      description: 'Find exactly what you need with intelligent search and cross-references'
    },
    {
      icon: '✓',
      title: 'Evidence-Based',
      description: 'All content reviewed by medical experts and regularly updated'
    },
    {
      icon: '📊',
      title: 'Track Progress',
      description: 'Monitor your learning journey with personalized analytics'
    }
  ]

  const popularTopics = [
    { id: 'cardiology', name: 'Cardiology', count: 450 },
    { id: 'neurology', name: 'Neurology', count: 380 },
    { id: 'gastroenterology', name: 'Gastroenterology', count: 320 },
    { id: 'respiratory', name: 'Respiratory Medicine', count: 290 },
    { id: 'endocrinology', name: 'Endocrinology', count: 275 },
    { id: 'nephrology', name: 'Nephrology', count: 240 }
  ]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Your Complete Medical Knowledge Platform
            </h1>
            <p className="hero-subtitle">
              Evidence-based medical information for healthcare professionals and students. 
              Master clinical decision-making with comprehensive, up-to-date resources.
            </p>
            
            <form onSubmit={handleSearch} className="hero-search">
              <input
                type="text"
                placeholder="Search diseases, drugs, procedures, or symptoms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="hero-search-input"
              />
              <button type="submit" className="hero-search-button">
                Search
              </button>
            </form>

            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Medical Topics</div>
              </div>
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Clinical Guidelines</div>
              </div>
              <div className="stat">
                <div className="stat-number">1M+</div>
                <div className="stat-label">Learners Worldwide</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <h2 className="section-title">Why Choose MedLearn</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="popular-topics">
        <div className="popular-container">
          <h2 className="section-title">Popular Specialties</h2>
          <div className="topics-grid">
            {popularTopics.map((topic) => (
              <div
                key={topic.id}
                className="topic-card"
                onClick={() => navigate(`/library?category=${topic.id}`)}
              >
                <h3 className="topic-name">{topic.name}</h3>
                <p className="topic-count">{topic.count} topics</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-container">
          <h2 className="cta-title">Start Learning Today</h2>
          <p className="cta-description">
            Join thousands of healthcare professionals advancing their medical knowledge
          </p>
          <button className="cta-button" onClick={() => navigate('/login')}>
            Start Free Trial
          </button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4 className="footer-title">MedLearn</h4>
            <p className="footer-text">
              Empowering healthcare professionals with evidence-based medical knowledge.
            </p>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">Product</h4>
            <ul className="footer-links">
              <li><a href="/library">Library</a></li>
              <li><a href="/features">Features</a></li>
              <li><a href="/pricing">Pricing</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/careers">Careers</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">Legal</h4>
            <ul className="footer-links">
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 MedLearn. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Home
