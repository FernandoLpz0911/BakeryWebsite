import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../language';
import orderMessage, { today } from '../orderMessage';
import './cssFiles/contact.css';

const EMAIL = 'ourdulcetentaciones@gmail.com';

function Field({ id, label, children }) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

const Contact = () => {
  const { language, text: { contact: text } } = useLanguage();
  const [search] = useSearchParams();
  const wanted = search.get('item') ?? ''; // set by the button on each menu item
  const [isOrder, setIsOrder] = useState(wanted !== '');
  const [status, setStatus] = useState('idle'); // idle, sending, sent or failed

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    const fields = Object.fromEntries(new FormData(form));
    const { subject, message } = isOrder
      ? orderMessage(fields, text, language)
      : { subject: `${text.question}: ${fields.name}`, message: fields.message };

    setStatus('sending');
    try {
      await emailjs.send('default_service', 'template_c9ycbm5', {
        user_name: fields.name,
        user_email: fields.email,
        user_phone: fields.phone,
        user_subject: subject,
        user_message: message,
      }, '5WhVsHFC0WI8ZP7jJ');
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('Could not send the message', error);
      setStatus('failed');
    }
  };

  return (
    <div className="contact-page-container">
      <main className="contact-main-content">
        <h1 className="section-heading">{text.heading}</h1>

        <div className="contact-info-and-form">
          <div className="contact-form-wrapper">
            <p className="contact-intro-text">{text.intro}</p>

            <form className="contact-form" onSubmit={send}>
              <fieldset className="contact-choice">
                <legend>{text.about}</legend>
                <label>
                  <input type="radio" name="about" checked={isOrder} onChange={() => setIsOrder(true)} />
                  {text.order}
                </label>
                <label>
                  <input type="radio" name="about" checked={!isOrder} onChange={() => setIsOrder(false)} />
                  {text.question}
                </label>
              </fieldset>

              {isOrder && (
                <>
                  <Field id="item" label={text.item}>
                    <input id="item" name="item" defaultValue={wanted} placeholder={text.itemPlaceholder} maxLength="200" className="input-field" required />
                  </Field>
                  <Field id="people" label={text.people}>
                    <input id="people" name="people" type="number" min="1" max="1000" inputMode="numeric" className="input-field" required />
                  </Field>
                  <Field id="date" label={text.date}>
                    <input id="date" name="date" type="date" min={today()} className="input-field" required />
                  </Field>
                  <Field id="time" label={text.time}>
                    <input id="time" name="time" type="time" className="input-field" />
                  </Field>
                </>
              )}

              <Field id="name" label={text.name}>
                <input id="name" name="name" autoComplete="name" className="input-field" required />
              </Field>
              <Field id="contactEmail" label={text.email}>
                <input id="contactEmail" name="email" type="email" autoComplete="email" className="input-field" required />
              </Field>
              <Field id="phone" label={text.phone}>
                <input id="phone" name="phone" type="tel" autoComplete="tel" className="input-field" />
              </Field>

              {isOrder ? (
                <Field id="notes" label={text.notes}>
                  <textarea id="notes" name="notes" rows="4" className="input-field" />
                </Field>
              ) : (
                <Field id="message" label={text.message}>
                  <textarea id="message" name="message" rows="6" className="input-field" required />
                </Field>
              )}

              {isOrder && <p className="contact-note">{text.notFinal}</p>}
              <button type="submit" className="submit-inquiry-button" disabled={status === 'sending'}>
                {status === 'sending' ? text.sending : isOrder ? text.sendOrder : text.send}
              </button>

              <p className="contact-status" role="status">
                {status === 'sent' && text.sent}
                {status === 'failed' && <>{text.failed} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
              </p>
            </form>
          </div>

          <div className="contact-details-wrapper">
            <p className="contact-intro-text">{text.chat}</p>
            <div className="contact-details-grid">
              <div className="detail-item">
                <h2 className="detail-label">{text.emailUs}</h2>
                <p className="detail-value"><a href={`mailto:${EMAIL}`} className="contact-link">{EMAIL}</a></p>
              </div>
              <div className="detail-item">
                <h2 className="detail-label">{text.hours}</h2>
                {text.openings.map((line) => <p key={line} className="detail-value">{line}</p>)}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
