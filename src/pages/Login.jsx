import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate()
  const [isSignUp, setIsSignUp] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    profession: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate login
    setIsLoggedIn(true)
    navigate('/')
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-info">
            <h1>Welcome to MedLearn</h1>
            <p>Your comprehensive medical knowledge platform</p>
            <div className="login-features">
              <div className="login-feature">
                <span className="feature-check">✓</span>
                <span>Access 10,000+ medical topics</span>
              </div>
              <div className="login-feature">
                <span className="feature-check">✓</span>
                <span>Evidence-based clinical guidelines</span>
              </div>
              <div className="login-feature">
                <span className="feature-check">✓</span>
                <span>Interactive learning tools</span>
              </div>
              <div className="login-feature">
                <span className="feature-check">✓</span>
                <span>Track your progress</span>
              </div>
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-container">
            <div className="login-header">
              <h2>{isSignUp ? 'Create Account' : 'Sign In'}</h2>
              <p>{isSignUp ? 'Join thousands of healthcare professionals' : 'Welcome back! Please login to your account'}</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {isSignUp && (
                <>
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Dr. John Doe"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="profession">Profession</label>
                    <select
                      id="profession"
                      name="profession"
                      value={formData.profession}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select your profession</option>
                      <option value="physician">Physician</option>
                      <option value="medical-student">Medical Student</option>
                      <option value="nurse">Nurse</option>
                      <option value="resident">Resident</option>
                      <option value="researcher">Researcher</option>
                      <option value="other">Other Healthcare Professional</option>
                    </select>
                  </div>
                </>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>

              {!isSignUp && (
                <div className="form-options">
                  <label className="checkbox-label">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="forgot-link">Forgot password?</a>
                </div>
              )}

              <button type="submit" className="login-btn">
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>

              <div className="divider">
                <span>OR</span>
              </div>

              <button type="button" className="social-btn google-btn">
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/>
                  <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/>
                  <path fill="#FBBC05" d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z"/>
                  <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/>
                </svg>
                Continue with Google
              </button>

              <button type="button" className="social-btn microsoft-btn">
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#f25022" d="M0 0h8v8H0z"/>
                  <path fill="#00a4ef" d="M10 0h8v8h-8z"/>
                  <path fill="#7fba00" d="M0 10h8v8H0z"/>
                  <path fill="#ffb900" d="M10 10h8v8h-8z"/>
                </svg>
                Continue with Microsoft
              </button>
            </form>

            <div className="login-footer">
              <p>
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button onClick={() => setIsSignUp(!isSignUp)} className="toggle-link">
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </div>

            <div className="trial-info">
              <p>🎁 Start your <strong>30-day free trial</strong> - no credit card required</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
