import { useState, useEffect } from "react"
import client from "../client"
import { Link } from 'react-router-dom';

import './cssFiles/foodDisplay.css';


const FoodDisplay = () => {
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState('loading');

  // Perform a fetch operation to retrieve the menu entries from Sanity.io
  useEffect(() => {
    client.fetch(
      `*[_type == "item"] {
        _id,
        name,
        description,
        price,
        image {
          asset -> {
            _id,
            url
          }
        }
      }`
    ).then((data) => {
      setEntries(data);
      setStatus('ready');
    })
    .catch((error) => {
      console.error('Could not load the menu', error);
      setStatus('failed');
    });
  }, []);

  return (
    <>
      <div className="order-page-container">

        <main className="order-main-content">
          <div className="content-wrapper"> 

            <h1 className="order-page-header">Explore Our Baked Goods</h1>
            
            {status === 'loading' && <p className="menu-message" role="status">Loading the menu...</p>}
            {status === 'failed' && (
              <p className="menu-message" role="alert">
                The menu could not be loaded. Please refresh the page, or <Link to="/Contact">ask us</Link> what
                is baking today.
              </p>
            )}
            {status === 'ready' && entries.length === 0 && (
              <p className="menu-message">
                Nothing on the menu right now. <Link to="/Contact">Send us a message</Link> for a custom order.
              </p>
            )}

            <div className="product-grid-order-page">

            {entries.map((item) => (
              <div key={item._id} className="product-card-order-page">
                {item.image?.asset?.url && (
                  <img
                    src={`${item.image.asset.url}?w=600&auto=format`}
                    alt={item.name}
                    className="product-image-order-page"
                    loading="lazy"
                  />
                )}

                <h3 className="product-name-order-page">{item.name}</h3>
                <p className="product-description-order-page">{item.description}</p>
                <div className="product-price-order-page">{item.price}</div>

              </div>
            ))}

          </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <Link to="/" className="back-button">Back to Home</Link>
            </div>
          </div> 
        </main> 
      </div>
    </>
  );
};

export default FoodDisplay;
