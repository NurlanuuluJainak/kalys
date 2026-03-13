import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Gallery.css';

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', name: 'Все', icon: '🖼️' },
    { id: 'houses', name: 'Дома', icon: '🏠' },
    { id: 'beach', name: 'Пляж', icon: '🏖️' },
    { id: 'territory', name: 'Территория', icon: '🌳' },
    { id: 'playground', name: 'Площадка', icon: '🎠' },
    { id: 'pool', name: 'Бассейн', icon: '🏊' },
  ];

  const galleryItems = [
    // Houses - 8 photos
    { id: 1, category: 'houses', title: 'A-Frame дом', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', emoji: '🏠' },
    { id: 2, category: 'houses', title: 'Интерьер дома', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80', emoji: '🛋️' },
    { id: 3, category: 'houses', title: 'Спальня', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', emoji: '🛏️' },
    { id: 4, category: 'houses', title: 'Терраса', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80', emoji: '🌅' },
    { id: 5, category: 'houses', title: 'Панорамные окна', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', emoji: '🪟' },
    { id: 6, category: 'houses', title: 'Дом вечером', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', emoji: '🌇' },
    { id: 7, category: 'houses', title: 'Гостиная', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80', emoji: '🏡' },
    { id: 8, category: 'houses', title: 'Кухня', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', emoji: '🍳' },
    // Beach - 6 photos
    { id: 9, category: 'beach', title: 'Озерный пляж', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', emoji: '🏖️' },
    { id: 10, category: 'beach', title: 'Шезлонги', image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80', emoji: '🏝️' },
    { id: 11, category: 'beach', title: 'Водные развлечения', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', emoji: '🚣' },
    { id: 12, category: 'beach', title: 'Закат на озере', image: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=800&q=80', emoji: '🌅' },
    { id: 13, category: 'beach', title: 'Песчаный берег', image: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=80', emoji: '🏖️' },
    { id: 14, category: 'beach', title: 'Пляжный отдых', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', emoji: '☀️' },
    // Territory - 8 photos
    { id: 15, category: 'territory', title: 'Вход', image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80', emoji: '🚪' },
    { id: 16, category: 'territory', title: 'Дорожки', image: 'https://images.unsplash.com/photo-1558929996-da64ba858215?w=800&q=80', emoji: '🛤️' },
    { id: 18, category: 'territory', title: 'BBQ зона', image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80', emoji: '🔥' },
    { id: 19, category: 'territory', title: 'Освещение', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80', emoji: '💡' },
    { id: 20, category: 'territory', title: 'Парковка', image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80', emoji: '🚗' },
    { id: 21, category: 'territory', title: 'Ландшафт', image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80', emoji: '🌿' },
    { id: 22, category: 'territory', title: 'Вид сверху', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', emoji: '🏞️' },
    // Playground - 6 photos
    { id: 23, category: 'playground', title: 'Детская площадка', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', emoji: '🎠' },
    { id: 24, category: 'playground', title: 'Качели', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', emoji: '🎢' },
    { id: 25, category: 'playground', title: 'Горка', image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80', emoji: '🛝' },
    { id: 26, category: 'playground', title: 'Песочница', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800&q=80', emoji: '🏖️' },
    { id: 27, category: 'playground', title: 'Игровая зона', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', emoji: '🎪' },
    { id: 28, category: 'playground', title: 'Дети играют', image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=800&q=80', emoji: '👶' },
    // Pool - 6 photos
    { id: 29, category: 'pool', title: 'Бассейн', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80', emoji: '🏊' },
    { id: 30, category: 'pool', title: 'Шезлонги у бассейна', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', emoji: '🛋️' },
    { id: 31, category: 'pool', title: 'Зонты', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', emoji: '☂️' },
    { id: 32, category: 'pool', title: 'Вода', image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80', emoji: '💦' },
    { id: 33, category: 'pool', title: 'Вечерний бассейн', image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800&q=80', emoji: '🌙' },
    { id: 34, category: 'pool', title: 'Зона отдыха', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80', emoji: '🌴' },
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="gallery-page">
      {/* Breadcrumb */}
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Главная</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Галерея</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="page-header-section">
        <div className="container">
          <div className="page-header">
            <span className="section-badge">📸 Фотографии</span>
            <h1 className="page-title">Галерея Комплекса</h1>
            <p className="page-subtitle">
              Красивые моменты нашего комплекса
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="filter-section">
        <div className="container">
          <div className="category-filter">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-section">
        <div className="container">
          <div className="gallery-grid">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="gallery-item"
                onClick={() => setSelectedImage(item)}
              >
                <div className="gallery-image">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="gallery-overlay">
                  <span className="gallery-icon">{item.emoji}</span>
                  <span className="gallery-title">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">8</span>
              <span className="stat-label">A-Frame домов</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">6</span>
              <span className="stat-label">Категорий</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{galleryItems.length}</span>
              <span className="stat-label">Фотографий</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">Довольных гостей</span>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>×</button>
            <img src={selectedImage.image} alt={selectedImage.title} />
            <div className="lightbox-caption">{selectedImage.title}</div>
            <div className="lightbox-nav">
              <button className="lightbox-prev" onClick={(e) => {
                e.stopPropagation();
                const currentIndex = galleryItems.findIndex(item => item.id === selectedImage.id);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : galleryItems.length - 1;
                setSelectedImage(galleryItems[prevIndex]);
              }}>‹</button>
              <button className="lightbox-next" onClick={(e) => {
                e.stopPropagation();
                const currentIndex = galleryItems.findIndex(item => item.id === selectedImage.id);
                const nextIndex = currentIndex < galleryItems.length - 1 ? currentIndex + 1 : 0;
                setSelectedImage(galleryItems[nextIndex]);
              }}>›</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
