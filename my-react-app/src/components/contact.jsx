import useNewsletter from "./useNewsletter";

export default function BrevoForm() {
  const { email, setEmail, status, signUp } = useNewsletter();

  return (
    <>
      <div className="newsletter-cta-section">
        <h2 className="newsletter-heading">Sign Up And Sweeten Your Inbox.</h2>
        <p className="newsletter-description">
          Be the first to know about New Creations, Exclusive Promotions, <br />
          and Sweet Surprises baked just for you.
        </p>
      </div>

      <div style={{ maxWidth: "450px", margin: "0 auto" }}>
        <form onSubmit={signUp}>
          <div className="emailAndButton">
            <label htmlFor="email" style={{ display: "none" }}>
              Email Address
            </label>
            <input
              className="newsletter-email-input"
              type="email"
              id="email"
              name="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="newsletter-submit-button" type="submit">
              →
            </button>
          </div>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </>
  );
}
