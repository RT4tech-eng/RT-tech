import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

const Header = ({ isLoggedIn, setIsLoggedIn }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/library?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="6" fill="#0066cc"/>
                <path d="M16 8L8 12V20L16 24L24 20V12L16 8Z" fill="white"/>
                <circle cx="16" cy="16" r="3" fill="#0066cc"/>
              </svg>
            </div>
            <span className="logo-text">MedLearn</span>
          </Link>
          
          <nav className="nav-links">
            <Link to="/library" className="nav-link">Library</Link>
            <Link to="/library?category=clinical" className="nav-link">Clinical</Link>
            <Link to="/library?category=basic" className="nav-link">Basic Sciences</Link>
            <Link to="/library?category=exam" className="nav-link">Exam Prep</Link>
          </nav>
        </div>

        <div className="header-center">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search medical topics, conditions, procedures..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </form>
        </div>

        <div className="header-right">
          {isLoggedIn ? (
            <>
              <button className="header-btn">My Progress</button>
              <div className="user-menu">
                <div className="user-avatar">JD</div>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="header-btn">Log In</Link>
              <Link to="/login" className="header-btn-primary">Start Free Trial</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
