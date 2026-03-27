import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';
import img13 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.02 (2).jpeg';
import img14 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.03.jpeg';
import img15 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.03 (1).jpeg';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: '📍',
      label: 'Адрес',
      value: 'Иссык-Куль, Кыргызстан',
      link: null
    },
    {
      icon: '📞',
      label: 'Телефон',
      value: '+996 (500) 819-093',
      link: 'tel:+996500819093'
    },
    {
      icon: '✉️',
      label: 'Email',
      value: 'info@ak-dobo.kg',
      link: 'mailto:info@ak-dobo.kg'
    },
    {
      icon: '🕐',
      label: 'Режим работы',
      value: 'Круглый год, 24/7',
      link: null
    },
  ];

  const faqs = [
    {
      question: 'Как забронировать дом?',
      answer: 'Вы можете забронировать дом позвонив нам напрямую, отправив email или заполнив форму бронирования на сайте.'
    },
    {
      question: 'Во сколько заезд и выезд?',
      answer: 'Время заезда с 14:00, время выезда до 12:00. Ранний заезд и поздний выезд возможны по договорённости.'
    },
    {
      question: 'Подходит ли для детей?',
      answer: 'Абсолютно! У нас есть детская площадка, мини-бассейн и множество семейных удобств.'
    },
    {
      question: 'Есть ли парковка?',
      answer: 'Да, у нас есть бесплатная парковка на 10-12 автомобилей на охраняемой территории.'
    },
  ];

  const mapImages = [img13, img14, img15];

  return (
    <div className="contact-page">
      {/* Breadcrumb */}
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Главная</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Контакты</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="page-header-section">
        <div className="container">
          <div className="page-header">
            <span className="section-badge">📞 Связь</span>
            <h1 className="page-title">Контакты</h1>
            <p className="page-subtitle">
              Свяжитесь с нами для бронирования и вопросов
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="section contact-main-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info-block">
              <h2 className="section-title">Свяжитесь с Нами</h2>
              <p className="contact-text">
                Мы будем рады услышать вас! Если у вас есть вопросы о
                нашем размещении, услугах или вы хотите сделать бронирование.
              </p>
              <div className="contact-details">
                {contactInfo.map((item, index) => (
                  <div key={index} className="contact-item">
                    <span className="contact-icon">{item.icon}</span>
                    <div className="contact-content">
                      <span className="contact-label">{item.label}</span>
                      {item.link ? (
                        <a href={item.link} className="contact-value">{item.value}</a>
                      ) : (
                        <span className="contact-value">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="social-section">
                <h3 className="social-title">Мы в социальных сетях</h3>
                <div className="social-links">
                  <a href="#" className="social-link instagram" aria-label="Instagram">
                    <span>📷</span>
                  </a>
                  <a href="#" className="social-link facebook" aria-label="Facebook">
                    <span>📘</span>
                  </a>
                  <a href="#" className="social-link whatsapp" aria-label="WhatsApp">
                    <span>💬</span>
                  </a>
                  <a href="#" className="social-link telegram" aria-label="Telegram">
                    <span>✈️</span>
                  </a>
                </div>
              </div>

              {/* Map Gallery */}
              <div className="contact-map-gallery">
                <h3 className="map-title">Наше расположение</h3>
                <div className="map-gallery-grid">
                  {mapImages.map((image, index) => (
                    <div key={index} className="map-gallery-item">
                      <img src={image} alt={`Карта ${index + 1}`} />
                      <div className="map-gallery-overlay">
                        <span>🗺️</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-block">
              <h2 className="section-title">Отправьте Сообщение</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Ваше Имя</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="Введите ваше имя"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Телефон</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    placeholder="+996 XXX XXX XXX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Сообщение</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Ваше сообщение..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100 btn-glow">
                  📩 Отправить Сообщение
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">❓ Помощь</span>
            <h2 className="section-title">Частые Вопросы</h2>
            <p className="section-subtitle">
              Ответы на популярные вопросы о нашем комплексе
            </p>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <h3 className="faq-question">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
