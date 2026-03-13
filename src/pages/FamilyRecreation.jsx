import React from 'react';
import { Link } from 'react-router-dom';
import './FamilyRecreation.css';

function FamilyRecreation() {
  const playgroundFeatures = [
    { icon: '🎢', name: 'Качели', description: 'Безопасные качели для разных возрастов', image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&q=80' },
    { icon: '🛝', name: 'Горка', description: 'Яркая горка с безопасным приземлением', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=600&q=80' },
    { icon: '🏖️', name: 'Песочница', description: 'Чистая песочница с игрушками', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=600&q=80' },
    { icon: '🧸', name: 'Мягкое покрытие', description: 'Резиновое безопасное покрытие', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=600&q=80' },
    { icon: '🪑', name: 'Лавочки', description: 'Удобные скамейки для родителей', image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=600&q=80' },
    { icon: '🌳', name: 'Тень', description: 'Естественная тень от деревьев', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=600&q=80' },
  ];

  const poolFeatures = [
    { icon: '🏊', name: 'Безопасная глубина', description: 'Глубина 40-60 см для детей', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&q=80' },
    { icon: '🛡️', name: 'Нескользящее покрытие', description: 'Безопасный пол вокруг бассейна', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80' },
    { icon: '🚧', name: 'Ограждение', description: 'Безопасный периметр бассейна', image: 'https://images.unsplash.com/photo-1558929996-da64ba858215?w=600&q=80' },
    { icon: '☂️', name: 'Зонты', description: 'Теневые зонты доступны', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80' },
    { icon: '🛋️', name: 'Шезлонги', description: 'Удобные шезлонги для отдыха', image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80' },
    { icon: '🚿', name: 'Летний душ', description: 'Душ с пресной водой', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80' },
  ];

  const safetyFeatures = [
    'Круглосуточное наблюдение',
    'Медицинский пункт nearby',
    'Спасатель в летний сезон',
    'Сертифицированное оборудование',
    'Экстренная связь доступна',
    'Видеонаблюдение зон',
  ];

  const familyImages = [

    'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80',
    'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80',
    'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80',
    'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80',
  ];

  return (
    <div className="family-page">
      {/* Breadcrumb */}
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Главная</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Отдых с семьей</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="page-header-section">
        <div className="container">
          <div className="page-header">
            <span className="section-badge">👨‍👩‍👧‍👦 Семьям</span>
            <h1 className="page-title">Семейный Отдых</h1>
            <p className="page-subtitle">
              Наш комплекс идеально подходит для семейного отдыха с детьми
            </p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section intro-section">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-image-block">
              <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80" alt="Семейный отдых" />
              <div className="intro-badge">
                <span>🎯</span>
                <span>Для семей с детьми</span>
              </div>
            </div>
            <div className="intro-content">
              <span className="section-badge">О комплексе</span>
              <h2 className="section-title">Идеально для Семей</h2>
              <p className="intro-text">
                В AK-DOBO мы понимаем, что путешествие с детьми требует особого
                внимания к безопасности и развлечениям. Поэтому мы создали
                специальные пространства для маленьких гостей.
              </p>
              <p className="intro-text">
                Наши семейные удобства включают современную детскую площадку и
                неглубокий мини-бассейн, созданный специально для детей.
              </p>
              <div className="intro-stats">
                <div className="stat-item">
                  <span className="stat-number">8×10 м</span>
                  <span className="stat-label">Площадка</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">4×6 м</span>
                  <span className="stat-label">Бассейн</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">40-60 см</span>
                  <span className="stat-label">Глубина</span>
                </div>
              </div>
              <Link to="/accommodation" className="btn btn-primary btn-lg">
                Забронировать дом →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Family Gallery Strip */}
      <section className="section family-gallery-section">
        <div className="container">
          <div className="family-gallery-grid">
            {familyImages.map((image, index) => (
              <div key={index} className="family-gallery-item">
                <img src={image} alt={`Семейный отдых ${index + 1}`} />
                <div className="family-gallery-overlay">
                  <span>❤️</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Playground Section */}
      <section className="section playground-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">🎠 Детям</span>
            <h2 className="section-title">Детская Площадка</h2>
            <p className="section-subtitle">Безопасное пространство для активных игр</p>
          </div>
          <div className="features-grid">
            {playgroundFeatures.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-image">
                  <img src={feature.image} alt={feature.name} />
                </div>
                <div className="feature-content">
                  <span className="feature-icon">{feature.icon}</span>
                  <h3 className="feature-title">{feature.name}</h3>
                  <p className="feature-text">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Pool Section */}
      <section className="section pool-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">🏊 Бассейн</span>
            <h2 className="section-title">Мини-Бассейн для Детей</h2>
            <p className="section-subtitle">Безопасные водные развлечения</p>
          </div>
          <div className="features-grid">
            {poolFeatures.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-image">
                  <img src={feature.image} alt={feature.name} />
                </div>
                <div className="feature-content">
                  <span className="feature-icon">{feature.icon}</span>
                  <h3 className="feature-title">{feature.name}</h3>
                  <p className="feature-text">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="section safety-section">
        <div className="container">
          <div className="safety-grid">
            <div className="safety-content">
              <span className="section-badge">🛡️ Безопасность</span>
              <h2 className="section-title">Безопасность — Главный Приоритет</h2>
              <p className="safety-text">
                Безопасность ваших детей — наш главный приоритет. Мы внедрили
                комплексные меры безопасности во всех зонах.
              </p>
              <ul className="safety-list">
                {safetyFeatures.map((item, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-primary btn-lg">
                Связаться с нами
              </Link>
            </div>
            <div className="safety-image-block">
              <img src="https://images.unsplash.com/photo-1558929996-da64ba858215?w=1200&q=80" alt="Безопасность" />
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
              а мы наслаждались спокойствием. Обязательно вернемся снова!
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

export default FamilyRecreation;
