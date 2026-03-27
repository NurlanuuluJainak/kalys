import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import img1 from '../assets/images/WhatsApp Image 2026-03-26 at 22.26.55.jpeg';
import img2 from '../assets/images/WhatsApp Image 2026-03-26 at 22.26.57.jpeg';
import img3 from '../assets/images/WhatsApp Image 2026-03-26 at 22.26.58.jpeg';
import img4 from '../assets/images/WhatsApp Image 2026-03-26 at 22.26.59.jpeg';
import img5 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.00.jpeg';
import img6 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.00 (1).jpeg';
import img7 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.00 (2).jpeg';
import img8 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.01.jpeg';
import img9 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.01 (1).jpeg';
import img10 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.01 (2).jpeg';
import img11 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.02.jpeg';
import img12 from '../assets/images/WhatsApp Image 2026-03-26 at 22.27.02 (1).jpeg';

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [img1, img2, img3];

  const advantages = [
    {
      icon: '🏠',
      title: 'A-Frame Дома',
      description: '8 комфортабельных экологичных A-Frame домов с современным дизайном и всеми удобствами',
      color: 'linear-gradient(135deg, #2c5f8d 0%, #1a3a5c 100%)'
    },
    {
      icon: '🏖️',
      title: 'Собственный Пляж',
      description: 'Прямой доступ к кристально чистому озеру с песчаным пляжем',
      color: 'linear-gradient(135deg, #4a90c2 0%, #2c5f8d 100%)'
    },
    {
      icon: '🔥',
      title: 'BBQ Зона',
      description: 'Центральная беседка для барбекю и незабываемых ужинов на свежем воздухе',
      color: 'linear-gradient(135deg, #d4a574 0%, #c49261 100%)'
    },
    {
      icon: '🏊',
      title: 'Мини-Бассейн',
      description: 'Детский бассейн глубиной 40-60 см с безопасным нескользящим покрытием',
      color: 'linear-gradient(135deg, #3d8cc4 0%, #1e6091 100%)'
    },
    {
      icon: '🎠',
      title: 'Детская Площадка',
      description: 'Безопасная площадка с качелями, горкой и песочницей для детей',
      color: 'linear-gradient(135deg, #e88d72 0%, #d4a574 100%)'
    },
    {
      icon: '🚗',
      title: 'Парковка',
      description: 'Бесплатная охраняемая парковка на 10-12 автомобилей на территории',
      color: 'linear-gradient(135deg, #6b7c8a 0%, #4e5968 100%)'
    },
  ];

  const targetAudience = [
    { icon: '👨‍👩‍👧‍👦', title: 'Семьи с детьми', subtitle: 'Идеально для детей' },
    { icon: '💑', title: 'Романтические пары', subtitle: 'Уединение и комфорт' },
    { icon: '👥', title: 'Компании друзей', subtitle: 'Веселый отдых' },
    { icon: '📸', title: 'Фотографы и блогеры', subtitle: 'Инстаграмные локации' },
  ];

  const galleryImages = [
    { id: 1, large: true, image: img4, emoji: '🏡', label: 'A-Frame Дома' },
    { id: 2, large: false, image: img5, emoji: '🌲', label: 'Природа' },
    { id: 3, large: false, image: img6, emoji: '🛋️', label: 'Интерьер' },
    { id: 4, large: false, image: img7, emoji: '🏖️', label: 'Пляж' },
    { id: 5, large: false, image: img8, emoji: '🔥', label: 'BBQ Зона' },
    { id: 6, large: false, image: img9, emoji: '🎠', label: 'Детям' },
  ];

  return (
    <div className="home">
      {/* Hero Section with Slider */}
      <section className="hero">
        <div className="hero-slider">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={slide} alt={`AK-DOBO слайд ${index + 1}`} />
            </div>
          ))}
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content container">
          <div className="hero-text fade-in-up">
            <span className="hero-badge">
              <span>🌲</span> Добро пожаловать в AK-DOBO
            </span>
            <h1 className="hero-title">
              Семейный отдых <br />
              <span className="highlight">на берегу Иссык-Куля</span>
            </h1>
            <p className="hero-description">
              Экологичные A-Frame дома с панорамными окнами и современным комфортом
              в окружении потрясающей природы гор и озера. Идеальное место для
              незабываемого отдыха с семьей и друзьями.
            </p>
            <div className="hero-buttons">
              <Link to="/accommodation" className="btn btn-accent btn-lg btn-glow">
                <span>🏡</span> Забронировать дом
              </Link>
              <Link to="/gallery" className="btn btn-outline-light btn-lg">
                <span>📷</span> Смотреть галерею
              </Link>
            </div>
            <div className="hero-features">
              <div className="hero-feature">
                <div className="hero-feature-icon">🏠</div>
                <span className="hero-feature-text">8 A-Frame домов</span>
              </div>
              <div className="hero-feature">
                <div className="hero-feature-icon">👥</div>
                <span className="hero-feature-text">До 6 гостей в доме</span>
              </div>
              <div className="hero-feature">
                <div className="hero-feature-icon">🏖️</div>
                <span className="hero-feature-text">100м до пляжа</span>
              </div>
              <div className="hero-feature">
                <div className="hero-feature-icon">💬</div>
                <span className="hero-feature-text">Поддержка 24/7</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Листайте вниз</span>
          <div className="scroll-indicator"></div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,64 C480,120 960,0 1440,64 L1440,120 L0,120 Z" fill="var(--off-white)"/>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <span className="section-badge">✨ О комплексе</span>
              <h2 className="section-title">Ваш идеальный отдых начинается здесь</h2>
              <p className="section-text">
                AK-DOBO — это современный комплекс A-Frame домов на берегу озера Иссык-Куль.
                Мы создали пространство, где природа и комфорт гармонично сочетаются для
                вашего незабываемого отдыха.
              </p>
              <p className="section-text">
                Каждый дом выполнен в современном стиле с панорамными окнами в потолок,
                чтобы вы могли просыпаться с видом на озеро и засыпать под звездным небом
                гор Иссык-Куля.
              </p>
              <div className="about-features">
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>Экологичные материалы</span>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>Панорамные окна</span>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>Современные удобства</span>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>Уникальный дизайн</span>
                </div>
              </div>
              <Link to="/infrastructure" className="btn btn-primary btn-lg">
                Узнать больше об инфраструктуре →
              </Link>
            </div>
            <div className="about-images">
              <div className="about-image-collage">
                <div className="about-image-card">
                  <img src={img10} alt="A-Frame дом" />
                  <div className="about-image-badge">Лучший выбор</div>
                </div>
                <div className="about-image-card">
                  <img src={img11} alt="Интерьер" />
                </div>
                <div className="about-image-card">
                  <img src={img12} alt="Вид на озеро" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview with Masonry */}
      <section className="section gallery-preview">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">📸 Галерея</span>
            <h2 className="section-title">Фотографии Комплекса</h2>
            <p className="section-subtitle">
              Посмотрите, как выглядит ваш будущий отдых
            </p>
          </div>
          <div className="gallery-masonry">
            {galleryImages.map((item) => (
              <div
                key={item.id}
                className={`gallery-item ${item.large ? 'large' : ''}`}
              >
                <img src={item.image} alt={item.label} />
                <div className="gallery-item-overlay">
                  <span>{item.emoji}</span>
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/gallery" className="btn btn-outline btn-lg">
              Смотреть все фотографии →
            </Link>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="section audience-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">🎯 Для кого</span>
            <h2 className="section-title">Идеально подходит для</h2>
            <p className="section-subtitle">
              Мы создали условия, которые понравятся каждому гостю
            </p>
          </div>
          <div className="audience-grid">
            {targetAudience.map((item, index) => (
              <div key={index} className="audience-card">
                <div className="audience-icon-wrapper">
                  <span className="audience-icon">{item.icon}</span>
                </div>
                <h3 className="audience-title">{item.title}</h3>
                <p className="audience-subtitle">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="section advantages-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">⭐ Преимущества</span>
            <h2 className="section-title">Почему выбирают AK-DOBO</h2>
            <p className="section-subtitle">
              Всё необходимое для комфортного отдыха в одном месте
            </p>
          </div>
          <div className="advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="advantage-card">
                <div
                  className="advantage-icon-wrapper"
                  style={{ background: advantage.color }}
                >
                  <span className="advantage-icon">{advantage.icon}</span>
                </div>
                <h3 className="advantage-title">{advantage.title}</h3>
                <p className="advantage-description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video/CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <div className="cta-badge">🎁 Специальное предложение</div>
            <h2 className="cta-title">Скидка 10% при бронировании от 3-х дней</h2>
            <p className="cta-text">
              Забронируйте A-Frame дом прямо сейчас и получите скидку на проживание,
              а также бесплатный доступ ко всем удобствам комплекса
            </p>
            <div className="cta-features">
              <span>✓ Панорамные окна</span>
              <span>✓ Кухня полностью</span>
              <span>✓ WiFi бесплатно</span>
              <span>✓ Парковка</span>
            </div>
            <div className="cta-buttons">
              <Link to="/accommodation" className="btn btn-accent btn-lg btn-glow">
                Выбрать дом →
              </Link>
              <a href="tel:+996500819093" className="btn btn-outline-light btn-lg">
                📞 +996 (500) 819-093
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="section testimonial-section">
        <div className="container">
          <div className="testimonial-card">
            <span className="testimonial-quote">"</span>
            <p className="testimonial-text">
              Это было лучшее место для семейного отдыха! Дети в восторге от площадки и бассейна,
              а мы наслаждались видами из панорамных окон. Обязательно вернемся снова!
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">👩</div>
              <div className="author-info">
                <span className="author-name">Елена К.</span>
                <span className="author-location">Алматы, Казахстан</span>
                <div className="author-rating">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
