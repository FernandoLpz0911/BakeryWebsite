import useNewsletter from "./useNewsletter";
import "./newsletter.css";

export default function BrevoForm() {
  const { email, setEmail, status, isSending, signUp } = useNewsletter();

  return (
    <>
      <h2 className="newsletter-heading">Sign Up And Sweeten Your Inbox.</h2>
      <p className="newsletter-description">
        Be the first to know about New Creations, Exclusive Promotions, and
        Sweet Surprises baked just for you.
      </p>

      <form onSubmit={signUp} className="newsletter-form">
        <div className="emailAndButton">
          <label htmlFor="email" className="visually-hidden">
            Email Address
          </label>
          <input
            className="newsletter-email-input"
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            className="newsletter-submit-button"
            type="submit"
            aria-label="Sign up"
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
        <p className="form-status" role="status">{status}</p>
      </form>
    </>
  );
}
