import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/accommodation', label: 'Размещение' },
    { path: '/family', label: 'Семьям' },
    { path: '/infrastructure', label: 'Инфраструктура' },
    { path: '/gallery', label: 'Галерея' },
    { path: '/contact', label: 'Контакты' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo" onClick={() => setIsMobileMenuOpen(false)}>
          <span className="logo-icon">🏡</span>
          <span className="logo-name">AK-DOBO</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="nav-desktop">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="header-right">
          <a href="tel:+996500123456" className="phone">
            <span>+996 (500) 123-456</span>
          </a>
          <Link to="/accommodation" className="btn-book">
            Забронировать
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`mobile-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'show' : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <a href="tel:+996500123456" className="mobile-phone">
          📞 +996 (500) 123-456
        </a>
      </div>
    </header>
  );
}

export default Header;
