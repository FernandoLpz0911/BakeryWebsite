import { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import './cssFiles/contact.css';


// Contact Page
const Contact = () => {
  const form = useRef();
  
  const [status, setStatus] = useState('idle'); // idle, sending, sent or failed

  // initialize the emailjs service
  useEffect(() => {
    emailjs.init('5WhVsHFC0WI8ZP7jJ');
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm('default_service', 'template_c9ycbm5', form.current)
      .then(() => {
        form.current.reset();
        setStatus('sent');
      })
      .catch((error) => {
        console.error('Could not send the message', error);
        setStatus('failed');
      });
  };

  return (
    <div className="contact-page-container">
      <main className="contact-main-content">
        <div className="content-wrapper">
          <h1 className="section-heading">Contact Us</h1>

          <div className="contact-info-and-form">

            <div className="contact-form-wrapper">
              <p className="contact-intro-text">
                Have a question about an order, custom sweets, or catering? Send us a message!
              </p>

              <form ref={form} className="contact-form" onSubmit={sendEmail}>
                <div className="form-group">
                  <label htmlFor="contactName">Your Name</label>
                  <input type="text" id="contactName" name="user_name" placeholder="Your Name" className="input-field" autoComplete="name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="contactEmail">Your Email</label>
                  <input type="email" id="contactEmail" name="user_email" placeholder="Your Email" className="input-field" autoComplete="email" required />
                </div>

                <div className="form-group">
                  <label htmlFor="contactPhone">Phone Number (Optional)</label>
                  <input type="tel" id="contactPhone" name="user_phone" autoComplete="tel" placeholder="Your Phone Number" className="input-field" />
                </div>

                <div className="form-group">
                  <label htmlFor="contactSubject">Subject (Optional)</label>
                  <input type="text" id="contactSubject" name="user_subject" placeholder="e.g., Catering Inquiry, Order Question" className="input-field" />
                </div>

                <div className="form-group">
                  <label htmlFor="contactMessage">Your Message</label>
                  <textarea id="contactMessage" name="user_message" required rows="6" placeholder="Tell us more about your sweet needs!" className="input-field"></textarea>
                </div>

                <button type="submit" className="submit-inquiry-button" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                <p className="contact-status" role="status">
                  {status === 'sent' && 'Thank you! Your message was sent.'}
                  {status === 'failed' && (
                    <>
                      Your message could not be sent. Please try again, or email us at{' '}
                      <a href="mailto:ourdulcetentaciones@gmail.com">ourdulcetentaciones@gmail.com</a>.
                    </>
                  )}
                </p>
              </form>
            </div>

            <div className="contact-details-wrapper">

              <p className="contact-intro-text">
                Prefer to chat? Find our contact details and hours below
              </p>

              <div className="contact-details-grid">
                <div className="detail-item">
                  <h3 className="detail-label">Email Us</h3>
                  <p className="detail-value"><a href="mailto:ourdulcetentaciones@gmail.com" className="contact-link">ourdulcetentaciones@gmail.com</a></p>
                </div>

                <div className="detail-item">
                  <h3 className="detail-label">Business Hours</h3>
                  <p className="detail-value">Mon - Fri: 4 PM - 8 PM</p>
                  <p className="detail-value">Sat: 11 AM - 6 PM</p>
                  <p className="detail-value">Sun: 4 PM - 8 PM</p>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
