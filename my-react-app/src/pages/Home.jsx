import { Link } from "react-router-dom";
import { useState, useRef } from "react";

import Contact from "../components/contact";
import { useLanguage } from "../language";

import './cssFiles/home.css';

const PRODUCT_IMAGES = ["/images/HeartCakes.jpg", "/images/Conchas.jpg", "/images/IndividualCupcake.jpg"];

const Home = () => {
  const { text: { home: text } } = useLanguage();
  const allImages = useRef([ // base array of image paths
    "/images/HeartCakes.jpg",
    "/images/Conchas.jpg",
    "/images/Cupcakes.jpg",
    "/images/Donuts.jpg",
    "/images/EventCakes.jpg"
  ]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);  // current img index
  const [leavingImageIndex, setLeavingImageIndex] = useState(null); // idx of image leaving
  const [direction, setDirection] = useState(null); // slide direction, uses next or prev

  const carouselRef = useRef(null); // can be adjusted

  // Function to move to the next image
  const goToNext = () => {
    if (leavingImageIndex !== null) return; // Prevent new animation if one is in progress

    setDirection('next');
    setLeavingImageIndex(currentImageIndex); 

    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % allImages.current.length);
      setLeavingImageIndex(null); 
      setDirection(null);
    }, 300); 
  };

  // Function to move to the previous image
  const goToPrev = () => {
    if (leavingImageIndex !== null) return; // prevent animation if in progress

    setDirection('prev');

    // set the leaving image idx to the current one
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + allImages.current.length) % allImages.current.length);
    setLeavingImageIndex(currentImageIndex);

    setTimeout(() => {
      setLeavingImageIndex(null);
      setDirection(null);
    }, 600); 
  };


  return (
    <div className="home-page-container">
      <section className="hero-section">
        <div className="hero-content">

          <div className="hero-image-carousel" ref={carouselRef}>
            {allImages.current.map((imageSrc, index) => {
              let classes = "hero-image";
              let zIndex = 0; // default image index

              if (index === currentImageIndex) {
                classes += " active"; // set image fully visible
                zIndex = allImages.current.length; // set it on top
              } else if (index === leavingImageIndex) {
                classes += ` leaving-${direction}`; // make image slide out below new top
                zIndex = allImages.current.length - 1;
              } else {
                zIndex = allImages.current.length - Math.abs(currentImageIndex - index);
                if (zIndex <= 0) zIndex = 1; // make sure we're never at negative index
              }

              return (
                <img
                  key={imageSrc}
                  src={imageSrc}
                  alt={text.photos[index]}
                  className={classes}
                  style={{ zIndex: zIndex }}
                />
              );
            })}

            <button className="carousel-nav-button prev" aria-label={text.previous} onClick={goToPrev}>&#10094;</button>
            <button className="carousel-nav-button next" aria-label={text.next} onClick={goToNext}>&#10095;</button>
          </div>

          <div className="hero-text">
            <h1 className="hero-headline">{text.headline}</h1>
            <p className="hero-description">{text.description}</p>

            <Link to="/FoodDisplay" className="hero-cta-button">
              {text.seeMenu}
            </Link>
          </div>
        </div>
      </section>

      <section className="featured-products-section">
        <h2 className="section-heading">{text.creations}</h2>
        <div className="product-grid">
          {text.products.map((product, index) => (
            <div key={product.title} className="product-card">
              <img src={PRODUCT_IMAGES[index]} alt="" className="product-image" />
              <h3 className="product-title">{product.title}</h3>
              <p className="product-description">{product.description}</p>
              <Link to="/FoodDisplay" className="product-cta-button">{product.link}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="about-us-section">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-heading">{text.beginning}</h2>

            {text.story.map((part) => <p key={part} className="about-description">{part}</p>)}

            <Link to="/About" className="learn-more-button">
              {text.learnMore}
            </Link>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-quote" lang="en">
          “Every treat from Dulce Tentaciones feels like a warm hug from home.
          Pure comfort in every bite!”
        </div>

        <p className="testimonial-source">- Estevan Garcia</p>
      </section>

      <section className="gifts-occasions-section">
        <h2 className="section-heading">{text.occasions}</h2>

        <div className="occasion-grid">
          <div className="occasion-card">
            <img src="/images/GiftedDonuts.jpg" alt="" className="occasion-image" />
            <h3 className="occasion-title">{text.gifts.title}</h3>
            <p className="occasion-description">{text.gifts.description}</p>
            <Link to="/FoodDisplay" className="occasion-cta-button">{text.gifts.link}</Link>
          </div>

          <div className="occasion-card">
            <img src="/images/BirthdayCake.jpg" alt="" className="occasion-image" />
            <h3 className="occasion-title">{text.events.title}</h3>
            <p className="occasion-description">{text.events.description}</p>
            <Link to="/Contact" className="occasion-cta-button">{text.events.link}</Link>
          </div>
        </div>
      </section>
      
      <section className="newsletter-cta-section">
        <Contact />
      </section>
    </div>
  );
};

export default Home;
