import { useLanguage } from "../language";
import useNewsletter from "./useNewsletter";
import "./newsletter.css";

export default function BrevoForm() {
  const { text: { newsletter: text } } = useLanguage();
  const { email, setEmail, status, isSending, signUp } = useNewsletter();

  return (
    <>
      <h2 className="newsletter-heading">{text.heading}</h2>
      <p className="newsletter-description">{text.description}</p>

      <form onSubmit={signUp} className="newsletter-form">
        <div className="emailAndButton">
          <label htmlFor="email" className="visually-hidden">{text.email}</label>
          <input
            className="newsletter-email-input"
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            placeholder={text.placeholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            className="newsletter-submit-button"
            type="submit"
            aria-label={text.button}
            disabled={isSending}
          >
            →
          </button>
        </div>
        {/* People never see this field. Bots fill it in and get ignored. */}
        <div className="hidden-field" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex="-1" autoComplete="off" />
        </div>
        <p className="form-status" role="status">{text[status]}</p>
      </form>
    </>
  );
}
