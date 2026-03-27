import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Главная' },
    { path: '/accommodation', label: 'Размещение' },
    { path: '/family', label: 'Семьям' },
    { path: '/infrastructure', label: 'Инфраструктура' },
    { path: '/gallery', label: 'Галерея' },
    { path: '/contact', label: 'Контакты' },
  ];

  const amenities = [
    'A-Frame дома',
    'Собственный пляж',
    'Бассейн',
    'Детская площадка',
    'BBQ зона',
    'Парковка',
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-main">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <span className="logo-icon">🏡</span>
                <span className="logo-name">AK-DOBO</span>
              </Link>
              <p className="footer-desc">
                Экологичный семейный отдых на берегу озера Иссык-Куль в комфортных A-Frame домах
              </p>
              <div className="footer-social">
                <a href="#" className="social-link" aria-label="Instagram">📷</a>
                <a href="#" className="social-link" aria-label="Facebook">📘</a>
                <a href="#" className="social-link" aria-label="WhatsApp">💬</a>
                <a href="#" className="social-link" aria-label="Telegram">✈️</a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-title">Навигация</h4>
              <ul className="footer-list">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Amenities */}
            <div className="footer-col">
              <h4 className="footer-title">Удобства</h4>
              <ul className="footer-list">
                {amenities.map((amenity, index) => (
                  <li key={index}>{amenity}</li>
                ))}
              </ul>
            </div>

            {/* Contacts */}
            <div className="footer-col">
              <h4 className="footer-title">Контакты</h4>
              <div className="footer-contacts">
                <div className="contact-row">
                  <span className="contact-icon">📍</span>
                  <div className="contact-info">
                    <span className="contact-label">Адрес</span>
                    <span className="contact-value">Иссык-Куль, Кыргызстан</span>
                  </div>
                </div>
                <div className="contact-row">
                  <span className="contact-icon">📞</span>
                  <div className="contact-info">
                    <span className="contact-label">Телефон</span>
                    <a href="tel:+996500819093" className="contact-value">+996 (500) 819-093</a>
                  </div>
                </div>
                <div className="contact-row">
                  <span className="contact-icon">✉️</span>
                  <div className="contact-info">
                    <span className="contact-label">Email</span>
                    <a href="mailto:info@ak-dobo.kg" className="contact-value">info@ak-dobo.kg</a>
                  </div>
                </div>
                <div className="contact-row">
                  <span className="contact-icon">🕐</span>
                  <div className="contact-info">
                    <span className="contact-label">Режим работы</span>
                    <span className="contact-value">Круглый год</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} AK-DOBO. Все права защищены.
            </p>
            <p className="developer">
              Разработано с ❤️ для семейного отдыха
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
