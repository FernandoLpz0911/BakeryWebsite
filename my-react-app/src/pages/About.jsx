import { Link } from 'react-router-dom';
import { useLanguage } from '../language';

import './cssFiles/about.css';

const About = () => {
  const { text: { about: text } } = useLanguage();
  return (
    <>
      <div className="about-page-container">
        <main className="about-main-content">

          <section className="about-intro-section section-padded">
            <div className="content-wrapper">
              <h1 className="about-page-heading">{text.heading}</h1>
              
              <div className="about-intro-content">
                  <div className="about-intro-text">
                    {text.story.map((part) => <p key={part} className="about-intro-paragraph">{part}</p>)}
                  </div>
              </div>
              
              <Link to="/FoodDisplay" className="about-shop-cta-button">{text.link}</Link>

            </div>
          </section>

          <section className="about-philosophy-section section-padded">
            <div className="content-wrapper">
                <h2 className="philosophy-heading">{text.philosophy}</h2>

                <div className="philosophy-points-grid">
                  {text.points.map((point) => (
                    <div key={point.title} className="philosophy-card">
                      <h3>{point.title}</h3>
                      <p>{point.text}</p>
                    </div>
                  ))}
                </div>
            </div>
          </section>

          <section className="testimonial-section section-padded">

            <div className="content-wrapper">

              <div className="testimonial-quote" lang="en">
                “Dulce Tentaciones consistently delivers pure joy. My go-to for happiness in a box!”
              </div>

              <p className="testimonial-source">- Stephany Delgado</p>
            </div>

          </section>

        </main>
      </div>
    </>
  );
};

export default About;
