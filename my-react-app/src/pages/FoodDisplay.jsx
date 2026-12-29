import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../client';
import { useLanguage } from '../language';
import './cssFiles/foodDisplay.css';

const MENU = `*[_type == "item"] {
  _id, name, nameEs, description, descriptionEs, price, allergens, available,
  "image": image.asset->url
}`;

const FoodDisplay = () => {
  const { language, text: { menu: text } } = useLanguage();
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    client.fetch(MENU)
      .then((data) => {
        // Items from before there was a switch have no value and stay on the menu.
        setEntries(data.filter((item) => item.available !== false));
        setStatus('ready');
      })
      .catch((error) => {
        console.error('Could not load the menu', error);
        setStatus('failed');
      });
  }, []);

  // An item without a translation shows in English.
  const inLanguage = (item, field) => (language === 'es' && item[`${field}Es`]) || item[field];

  return (
    <div className="order-page-container">
      <main className="order-main-content">
        <h1 className="order-page-header">{text.heading}</h1>

        {status === 'loading' && <p className="menu-message" role="status">{text.loading}</p>}
        {(status === 'failed' || (status === 'ready' && entries.length === 0)) && (
          <p className="menu-message" role="alert">
            {status === 'failed' ? text.failed : text.empty} <Link to="/Contact">{text.message}</Link>
          </p>
        )}

        <div className="product-grid-order-page">
          {entries.map((item) => (
            <div key={item._id} className="product-card-order-page">
              {item.image && (
                <img src={`${item.image}?w=600&auto=format`} alt="" className="product-image-order-page" loading="lazy" />
              )}
              <h2 className="product-name-order-page">{inLanguage(item, 'name')}</h2>
              <p className="product-description-order-page">{inLanguage(item, 'description')}</p>
              {item.allergens && <p className="product-description-order-page">{text.allergens}: {item.allergens}</p>}
              <div className="product-price-order-page">{item.price}</div>
              <Link
                to={`/Contact?item=${encodeURIComponent(inLanguage(item, 'name'))}`}
                aria-label={`${text.order}: ${inLanguage(item, 'name')}`}
                className="product-order-button"
              >
                {text.order}
              </Link>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/" className="back-button">{text.back}</Link>
        </div>
      </main>
    </div>
  );
};

export default FoodDisplay;
