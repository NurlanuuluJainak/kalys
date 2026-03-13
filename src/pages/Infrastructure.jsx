import React from 'react';
import { Link } from 'react-router-dom';
import './Infrastructure.css';

function Infrastructure() {
  const infrastructureItems = [
    {
      id: 1,
      icon: '🔥',
      title: 'BBQ Беседка',
      description: 'Центральная крытая беседка с оборудованием для барбекю для незабываемых ужинов на свежем воздухе.',
      features: ['Крытая зона', 'Мангалы', 'Обеденные столы', 'Освещение'],
      image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80'
    },
    {
      id: 2,
      icon: '🚗',
      title: 'Парковка',
      description: 'Охраняемая парковка на 10-12 автомобилей рядом со входом для удобного доступа.',
      features: ['10-12 мест', 'Охрана 24/7', 'Освещение', 'Бесплатно'],
      image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80'
    },
    {
      id: 3,
      icon: '🚧',
      title: 'Ограждение',
      description: 'Полное ограждение территории обеспечивает безопасность и приватность для всех гостей.',
      features: ['По периметру', 'Контроль доступа', 'Ворота', 'Приватность'],
      image: 'https://images.unsplash.com/photo-1558929996-da64ba858215?w=800&q=80'
    },
    {
      id: 4,
      icon: '🛤️',
      title: 'Прогулочные дорожки',
      description: 'Красивые ландшафтные дорожки соединяют все зоны комплекса для вечерних прогулок.',
      features: ['Мощеные', 'Освещение', 'Ландшафт', 'Доступность'],
      image: 'https://images.unsplash.com/photo-1558929996-da64ba858215?w=800&q=80'
    },
    {
      id: 5,
      icon: '🌳',
      title: 'Зеленая зона',
      description: 'Зеленые зоны со взрослыми деревьями обеспечивают естественную тень и спокойствие.',
      features: ['Деревья', 'Сады', 'Зоны отдыха', 'Тень'],
      image: 'https://images.unsplash.com/photo-1558929996-da64ba858215?w=800&q=80'
    },
    {
      id: 6,
      icon: '💡',
      title: 'Освещение',
      description: 'Полное наружное освещение обеспечивает безопасное передвижение ночью.',
      features: ['LED светильники', 'Дорожки', 'Атмосфера', 'Энергоэффективность'],
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80'
    },
  ];

  const sitePlan = [
    { name: 'A-Frame дома', count: 8, icon: '🏠' },
    { name: 'BBQ беседка', count: 1, icon: '🔥' },
    { name: 'Парковочные места', count: '10-12', icon: '🚗' },
    { name: 'Детская площадка', count: 1, icon: '🎠' },
    { name: 'Мини-бассейн', count: 1, icon: '🏊' },
    { name: 'Зеленые зоны', count: 3, icon: '🌳' },
  ];

  const additionalImages = [
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80',

    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80',
  ];

  return (
    <div className="infrastructure-page">
      {/* Breadcrumb */}
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Главная</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Инфраструктура</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="page-header-section">
        <div className="container">
          <div className="page-header">
            <span className="section-badge">🏗️ Инфраструктура</span>
            <h1 className="page-title">Объекты Комплекса</h1>
            <p className="page-subtitle">
              Всё необходимое для комфортного и приятного пребывания
            </p>
          </div>
        </div>
      </section>

      {/* Site Plan Overview */}
      <section className="section plan-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">📊 Обзор</span>
            <h2 className="section-title">Наш комплекс включает</h2>
            <p className="section-subtitle">
              Продуманная инфраструктура для вашего комфорта
            </p>
          </div>
          <div className="plan-grid">
            {sitePlan.map((item, index) => (
              <div key={index} className="plan-card">
                <span className="plan-icon">{item.icon}</span>
                <span className="plan-count">{item.count}</span>
                <span className="plan-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Details */}
      <section className="section details-section">
        <div className="container">
          <div className="infrastructure-grid">
            {infrastructureItems.map((item) => (
              <div key={item.id} className="infra-card">
                <div className="infra-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="infra-content">
                  <span className="infra-icon">{item.icon}</span>
                  <h3 className="infra-title">{item.title}</h3>
                  <p className="infra-description">{item.description}</p>
                  <ul className="infra-features">
                    {item.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="section infra-gallery-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">📸 Галерея</span>
            <h2 className="section-title">Дополнительные фото</h2>
            <p className="section-subtitle">
              Ещё больше фотографий нашей инфраструктуры
            </p>
          </div>
          <div className="infra-gallery-grid">
            {additionalImages.map((image, index) => (
              <div key={index} className="infra-gallery-item">
                <img src={image} alt={`Инфраструктура ${index + 1}`} />
                <div className="infra-gallery-overlay">
                  <span>🌟</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">⭐ Сервис</span>
            <h2 className="section-title">Дополнительные Услуги</h2>
            <p className="section-subtitle">
              Мы предлагаем различные услуги для вашего комфорта
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <span className="service-icon">🧹</span>
              <h3 className="service-title">Ежедневная уборка</h3>
              <p className="service-text">Регулярная уборка для всех домов</p>
            </div>
            <div className="service-card">
              <span className="service-icon">🔒</span>
              <h3 className="service-title">Охрана 24/7</h3>
              <p className="service-text">Круглосуточная охрана территории</p>
            </div>
            <div className="service-card">
              <span className="service-icon">📶</span>
              <h3 className="service-title">Бесплатный WiFi</h3>
              <p className="service-text">Высокоскоростной интернет</p>
            </div>
            <div className="service-card">
              <span className="service-icon">🚲</span>
              <h3 className="service-title">Прокат велосипедов</h3>
              <p className="service-text">Исследуйте окрестности</p>
            </div>
            <div className="service-card">
              <span className="service-icon">🍳</span>
              <h3 className="service-title">Завтраки</h3>
              <p className="service-text">Свежие завтраки по заказу</p>
            </div>
            <div className="service-card">
              <span className="service-icon">🧭</span>
              <h3 className="service-title">Экскурсии</h3>
              <p className="service-text">Организация туров по региону</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Infrastructure;
