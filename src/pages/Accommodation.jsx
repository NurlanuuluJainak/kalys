import React from 'react';
import { Link } from 'react-router-dom';
import './Accommodation.css';

function Accommodation() {
  const houses = [
    {
      id: 1,
      name: 'Дом №1 - С видом на озеро',
      capacity: '2-4 гостя',
      area: '45 м²',
      floor: '1 этаж',
      features: ['Панорамные окна', 'King кровать', 'Диван-кровать', 'Терраса с видом'],
      price: '15 000',
      pricePeriod: 'сом / ночь',
      available: true,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      badge: 'Популярный'
    },
    {
      id: 2,
      name: 'Дом №2 - Сад',
      capacity: '2-4 гостя',
      area: '45 м²',
      floor: '1 этаж',
      features: ['Панорамные окна', 'Queen кровать', 'Диван-кровать', 'Садовая терраса'],
      price: '14 000',
      pricePeriod: 'сом / ночь',
      available: true,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      badge: null
    },
    {
      id: 3,
      name: 'Дом №3 - Семейный',
      capacity: '4-6 гостей',
      area: '55 м²',
      floor: '2 этажа',
      features: ['Две спальни', 'Полная кухня', 'Обеденная зона', 'Большая терраса'],
      price: '20 000',
      pricePeriod: 'сом / ночь',
      available: true,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      badge: 'Для семей'
    },
    {
      id: 4,
      name: 'Дом №4 - Романтик',
      capacity: '2 гостя',
      area: '40 м²',
      floor: '1 этаж',
      features: ['King кровать', 'Камин', 'Джакузи', 'Частная терраса'],
      price: '18 000',
      pricePeriod: 'сом / ночь',
      available: false,
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
      badge: 'Люкс'
    },
    {
      id: 5,
      name: 'Дом №5 - Стандарт',
      capacity: '2-3 гостя',
      area: '42 м²',
      floor: '1 этаж',
      features: ['Queen кровать', 'Мини-кухня', 'Рабочая зона', 'Балкон'],
      price: '13 000',
      pricePeriod: 'сом / ночь',
      available: true,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
      badge: 'Эконом'
    },
    {
      id: 6,
      name: 'Дом №6 - Делюкс',
      capacity: '2-4 гостя',
      area: '50 м²',
      floor: '1 этаж',
      features: ['King кровать', 'Гостиная зона', 'Премиум удобства', 'Вид на озеро'],
      price: '17 000',
      pricePeriod: 'сом / ночь',
      available: true,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
      badge: null
    },
    {
      id: 7,
      name: 'Дом №7 - Эко',
      capacity: '2-4 гостя',
      area: '45 м²',
      floor: '1 этаж',
      features: ['Солнечные батареи', 'Эко материалы', 'Queen кровать', 'Вид на природу'],
      price: '14 500',
      pricePeriod: 'сом / ночь',
      available: true,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
      badge: 'Эко'
    },
    {
      id: 8,
      name: 'Дом №8 - Премиум',
      capacity: '4-6 гостей',
      area: '60 м²',
      floor: '2 этажа',
      features: ['Два этажа', 'Мастер-спальня', 'Полная кухня', 'Панорамная терраса'],
      price: '22 000',
      pricePeriod: 'сом / ночь',
      available: true,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      badge: 'VIP'
    },
  ];

  const amenities = [
    { icon: '❄️', name: 'Кондиционер' },
    { icon: '📶', name: 'Бесплатный WiFi' },
    { icon: '📺', name: 'Smart TV' },
    { icon: '☕', name: 'Кофемашина' },
    { icon: '🧊', name: 'Холодильник' },
    { icon: '🚿', name: 'Горячий душ' },
    { icon: '🧴', name: 'Туалетные принадлежности' },
    { icon: '👕', name: 'Фен' },
    { icon: '🍳', name: 'Кухонные принадлежности' },
    { icon: '🛏️', name: 'Постельное бельё' },
    { icon: '🪑', name: 'Мебель на террасе' },
    { icon: '🅿️', name: 'Парковка' },
  ];

  const interiorImages = [
    'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80',
    'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80',
  ];

  return (
    <div className="accommodation-page">
      {/* Breadcrumb */}
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Главная</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Размещение</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="page-header-section">
        <div className="container">
          <div className="page-header">
            <span className="section-badge">🏡 Наши дома</span>
            <h1 className="page-title">A-Frame Дома</h1>
            <p className="page-subtitle">
              8 комфортабельных экологичных A-Frame домов с панорамными окнами
              и современным дизайном для незабываемого отдыха на берегу Иссык-Куля
            </p>
          </div>
        </div>
      </section>

      {/* Houses Grid */}
      <section className="section houses-section">
        <div className="container">
          <div className="houses-grid">
            {houses.map((house) => (
              <div key={house.id} className={`house-card ${!house.available ? 'unavailable' : ''}`}>
                <div className="house-image">
                  <img src={house.image} alt={house.name} />
                  {house.badge && (
                    <div className={`house-badge ${house.badge === 'Популярный' ? 'badge-popular' : ''}`}>
                      {house.badge}
                    </div>
                  )}
                  {!house.available && (
                    <div className="occupied-badge">Занят</div>
                  )}
                  <div className="house-floor">{house.floor}</div>
                </div>
                <div className="house-content">
                  <h3 className="house-name">{house.name}</h3>
                  <div className="house-meta">
                    <span className="meta-item">👥 {house.capacity}</span>
                    <span className="meta-item">📐 {house.area}</span>
                  </div>
                  <ul className="house-features">
                    {house.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                  <div className="house-footer">
                    <div className="house-price-block">
                      <span className="house-price">{house.price}</span>
                      <span className="house-price-period">{house.pricePeriod}</span>
                    </div>
                    <button
                      className={`btn btn-sm ${house.available ? 'btn-primary' : 'btn-disabled'}`}
                      disabled={!house.available}
                    >
                      {house.available ? 'Забронировать' : 'Занят'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interior Gallery */}
      <section className="section interior-gallery-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">✨ Интерьер</span>
            <h2 className="section-title">Внутри домов</h2>
            <p className="section-subtitle">
              Современный дизайн и уютная атмосфера в каждом доме
            </p>
          </div>
          <div className="interior-grid">
            {interiorImages.map((image, index) => (
              <div key={index} className="interior-card">
                <img src={image} alt={`Интерьер дома ${index + 1}`} />
                <div className="interior-overlay">
                  <span>🏠</span>
                  <span>Дом {index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="section amenities-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-badge">✨ Удобства</span>
            <h2 className="section-title">Во всех домах есть</h2>
            <p className="section-subtitle">
              Полный набор современных удобств для комфортного проживания
            </p>
          </div>
          <div className="amenities-grid">
            {amenities.map((amenity, index) => (
              <div key={index} className="amenity-card">
                <span className="amenity-icon">{amenity.icon}</span>
                <span className="amenity-name">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section info-section">
        <div className="container">
          <div className="info-grid">
            <div className="info-content">
              <span className="section-badge">🏗️ О дизайне</span>
              <h2 className="section-title">A-Frame Архитектура</h2>
              <p className="info-text">
                Наши A-Frame дома спроектированы с заботой об экологии и комфорте.
                Треугольная форма обеспечивает отличную теплоизоляцию и создаёт
                уютную атмосферу, идеальную для отдыха.
              </p>
              <p className="info-text">
                Каждый дом оборудован панорамными окнами в пол, которые наполняют
                интерьер естественным светом и открывают потрясающие виды на
                окружающую природу и озеро.
              </p>
              <div className="info-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">🌿</span>
                  <span>Экологичные материалы</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🔊</span>
                  <span>Звукоизоляция</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🌡️</span>
                  <span>Комфорт круглый год</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🔒</span>
                  <span>Безопасность и приватность</span>
                </div>
              </div>
            </div>
            <div className="info-image-block">
              <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80" alt="A-Frame архитектура" />
            </div>
          </div>
        </div>
      </section>

      {/* Booking Info */}
      <section className="section booking-info-section">
        <div className="container">
          <div className="booking-info-grid">
            <div className="info-card">
              <div className="info-card-icon">📅</div>
              <h3 className="info-card-title">Время заезда</h3>
              <p className="info-card-text">Заезд: 14:00 | Выезд: 12:00</p>
            </div>
            <div className="info-card">
              <div className="info-card-icon">💳</div>
              <h3 className="info-card-title">Оплата</h3>
              <p className="info-card-text">Наличные, карты, перевод</p>
            </div>
            <div className="info-card">
              <div className="info-card-icon">🐾</div>
              <h3 className="info-card-title">Питомцы</h3>
              <p className="info-card-text">По договорённости</p>
            </div>
            <div className="info-card">
              <div className="info-card-icon">📞</div>
              <h3 className="info-card-title">Бронирование</h3>
              <p className="info-card-text">+996 (500) 123-456</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Accommodation;
