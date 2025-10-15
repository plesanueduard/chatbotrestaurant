import React from 'react';
import './App.css';
import products from './products';
import ProductCard from './ProductCard';
import ChatWidget from './ChatWidget'; // 👈 importăm chatul personalizat

function App() {
  return (
    <div className="App">
      <header>
        <h1>🍝 The Bowl</h1>
        <p>Bun venit! Alege ce îți face poftă.</p>
      </header>

      <main className="menu-container">
        {products.map((prod, index) => (
          <ProductCard
            key={index}
            name={prod.name}
            price={prod.price}
            weight={prod.weight}
            image={prod.image}
            description={prod.description}
          />
        ))}
      </main>

      <section className="info-section">
        <div className="info-card">
          <h2>🕐 Program</h2>
          <p>Luni – Duminică: <strong>10:00 – 22:00</strong></p>
          <p>Suntem deschiși zilnic pentru tine!</p>
        </div>

        <div className="info-card">
          <h2>📍 Locație</h2>
          <p>Str. Mihai Eminescu 45, București</p>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.8897133273137!2d26.102538915520734!3d44.43966337910284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff4038cb4ed1%3A0xfef01f6e57c36488!2sStrada%20Mihai%20Eminescu%2045%2C%20Bucure%C8%99ti!5e0!3m2!1sro!2sro!4v1675632412345!5m2!1sro!2sro"
            width="100%"
            height="220"
            style={{ border: 0, borderRadius: '10px' }}
            allowFullScreen=""
            loading="lazy"
            title="Locația restaurantului"
          ></iframe>
        </div>

        <div className="info-card">
          <h2>💬 Recenzii</h2>
          <div className="review">
            <p>⭐️⭐️⭐️⭐️⭐️</p>
            <p>„Cea mai bună pizza din oraș! Servire excelentă.” – <strong>Ana</strong></p>
          </div>
          <div className="review">
            <p>⭐️⭐️⭐️⭐️⭐️</p>
            <p>„Pastele Carbonara sunt delicioase și autentice!” – <strong>Radu</strong></p>
          </div>
          <div className="review">
            <p>⭐️⭐️⭐️⭐️⭐️</p>
            <p>„Burgerul cu vită este incredibil. Recomand!” – <strong>Ioana</strong></p>
          </div>
        </div>
      </section>

      {/* 🍷 Chat AI ospătar */}
      <ChatWidget />
    </div>
  );
}

export default App;
