import React, { useState } from 'react'

export default function Navbar({ onNavigate, onOpenEnroll }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (id) => {
    onNavigate(id)
    setMobileMenuOpen(false)
  }

  const handleEnrollClick = () => {
    if (onOpenEnroll) {
      onOpenEnroll()
    } else {
      handleNavClick('enroll')
    }
    setMobileMenuOpen(false)
  }

  return (
    <header className="navbar-header">
      <div className="container nav-container">
        <a href="#hero" className="brand-logo" onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}>
          {/* Official Logo */}
          <div className="logo-wrapper">
            <img 
              src="/logo.jpg" 
              alt="AstraSkill AI — Learn • Skill • Grow" 
              className="logo-img"
              onError={(e) => {
                e.target.style.display = 'none';
                if (e.target.nextSibling) {
                  e.target.nextSibling.style.display = 'flex';
                }
              }}
            />
            <div className="logo-placeholder-fallback" style={{ display: 'none' }}>
              <span className="logo-icon">⚡</span>
              <div className="logo-text-group">
                <span className="logo-title">AstraSkill <span className="logo-highlight">AI</span></span>
                <span className="logo-sub">Learn • Skill • Grow</span>
              </div>
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="desktop-nav">
          <button type="button" className="nav-link" onClick={() => handleNavClick('about')}>About Us</button>
          <button type="button" className="nav-link" onClick={() => handleNavClick('courses')}>Courses</button>
          <button type="button" className="nav-link" onClick={() => handleNavClick('why-us')}>Why Us</button>
          <button type="button" className="nav-link" onClick={() => handleNavClick('how-it-works')}>How It Works</button>
          <button type="button" className="btn btn-primary nav-cta" onClick={handleEnrollClick}>Enroll Now</button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          type="button" 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <button type="button" className="mobile-nav-link" onClick={() => handleNavClick('about')}>About Us</button>
          <button type="button" className="mobile-nav-link" onClick={() => handleNavClick('courses')}>Courses</button>
          <button type="button" className="mobile-nav-link" onClick={() => handleNavClick('why-us')}>Why Us</button>
          <button type="button" className="mobile-nav-link" onClick={() => handleNavClick('how-it-works')}>How It Works</button>
          <button type="button" className="btn btn-primary mobile-cta" onClick={handleEnrollClick}>Enroll Now</button>
        </div>
      )}
    </header>
  )
}
