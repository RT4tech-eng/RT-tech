import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import './Library.css'

const Library = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    if (category) setSelectedCategory(category)
    if (search) setSearchQuery(search)
  }, [searchParams])

  const categories = [
    { id: 'all', name: 'All Topics', count: 2450 },
    { id: 'cardiology', name: 'Cardiology', count: 450 },
    { id: 'neurology', name: 'Neurology', count: 380 },
    { id: 'gastroenterology', name: 'Gastroenterology', count: 320 },
    { id: 'respiratory', name: 'Respiratory', count: 290 },
    { id: 'endocrinology', name: 'Endocrinology', count: 275 },
    { id: 'nephrology', name: 'Nephrology', count: 240 },
    { id: 'hematology', name: 'Hematology', count: 210 },
    { id: 'infectious', name: 'Infectious Disease', count: 285 }
  ]

  const topics = [
    {
      id: 1,
      title: 'Acute Myocardial Infarction',
      category: 'cardiology',
      description: 'Comprehensive overview of diagnosis, treatment, and management of acute MI including STEMI and NSTEMI.',
      tags: ['Emergency', 'Critical Care', 'Cardiology'],
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      title: 'Type 2 Diabetes Mellitus',
      category: 'endocrinology',
      description: 'Evidence-based guidelines for diagnosis, pharmacological treatment, and lifestyle interventions.',
      tags: ['Chronic Disease', 'Endocrinology', 'Primary Care'],
      lastUpdated: '2024-01-20'
    },
    {
      id: 3,
      title: 'Stroke - Ischemic',
      category: 'neurology',
      description: 'Acute management, thrombolysis protocols, and secondary prevention strategies for ischemic stroke.',
      tags: ['Emergency', 'Neurology', 'Critical Care'],
      lastUpdated: '2024-01-18'
    },
    {
      id: 4,
      title: 'Chronic Obstructive Pulmonary Disease',
      category: 'respiratory',
      description: 'COPD diagnosis, staging, pharmacotherapy, and pulmonary rehabilitation guidelines.',
      tags: ['Respiratory', 'Chronic Disease', 'Primary Care'],
      lastUpdated: '2024-01-12'
    },
    {
      id: 5,
      title: 'Hypertension Management',
      category: 'cardiology',
      description: 'Updated guidelines for diagnosis, risk stratification, and stepwise pharmacological treatment.',
      tags: ['Cardiology', 'Primary Care', 'Preventive Medicine'],
      lastUpdated: '2024-01-25'
    },
    {
      id: 6,
      title: 'Acute Kidney Injury',
      category: 'nephrology',
      description: 'Classification, causes, diagnostic approach, and management of AKI in hospital settings.',
      tags: ['Nephrology', 'Critical Care', 'Emergency'],
      lastUpdated: '2024-01-10'
    },
    {
      id: 7,
      title: 'Community-Acquired Pneumonia',
      category: 'infectious',
      description: 'Diagnostic criteria, severity assessment, and antibiotic selection for CAP.',
      tags: ['Infectious Disease', 'Respiratory', 'Emergency'],
      lastUpdated: '2024-01-22'
    },
    {
      id: 8,
      title: 'Gastroesophageal Reflux Disease',
      category: 'gastroenterology',
      description: 'Pathophysiology, diagnosis, lifestyle modifications, and pharmacological management of GERD.',
      tags: ['Gastroenterology', 'Primary Care'],
      lastUpdated: '2024-01-08'
    }
  ]

  const filteredTopics = topics.filter(topic => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory
    const matchesSearch = searchQuery === '' || 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="library">
      <div className="library-container">
        <aside className="sidebar">
          <h2 className="sidebar-title">Specialties</h2>
          <div className="categories">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-name">{category.name}</span>
                <span className="category-count">{category.count}</span>
              </button>
            ))}
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-section-title">Quick Links</h3>
            <div className="quick-links">
              <a href="#" className="quick-link">Clinical Guidelines</a>
              <a href="#" className="quick-link">Drug Database</a>
              <a href="#" className="quick-link">Calculators</a>
              <a href="#" className="quick-link">Exam Questions</a>
            </div>
          </div>
        </aside>

        <main className="content">
          <div className="content-header">
            <h1 className="content-title">Medical Library</h1>
            <p className="content-subtitle">
              Browse our comprehensive collection of medical topics and clinical guidelines
            </p>
          </div>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Filter topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="filter-input"
            />
            <div className="view-options">
              <button className="view-btn active">Grid</button>
              <button className="view-btn">List</button>
            </div>
          </div>

          <div className="results-info">
            <span>{filteredTopics.length} topics found</span>
          </div>

          <div className="topics-list">
            {filteredTopics.map(topic => (
              <div
                key={topic.id}
                className="topic-item"
                onClick={() => navigate(`/topic/${topic.id}`)}
              >
                <div className="topic-header">
                  <h3 className="topic-title">{topic.title}</h3>
                  <span className="topic-category">{topic.category}</span>
                </div>
                <p className="topic-description">{topic.description}</p>
                <div className="topic-footer">
                  <div className="topic-tags">
                    {topic.tags.map((tag, index) => (
                      <span key={index} className="topic-tag">{tag}</span>
                    ))}
                  </div>
                  <span className="topic-date">Updated {topic.lastUpdated}</span>
                </div>
              </div>
            ))}
          </div>

          {filteredTopics.length === 0 && (
            <div className="no-results">
              <p>No topics found matching your criteria.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
                Clear filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Library
