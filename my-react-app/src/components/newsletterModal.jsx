import { useState, useEffect } from "react";
import useNewsletter from "./useNewsletter";
import "./newsletter.css";

export default function NewsletterModal() {
  const { email, setEmail, status, signUp } = useNewsletter();
  const [isOpen, setIsOpen] = useState(false);

  // Show the popup once per visit.
  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("newsletterPopupSeen");

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem("newsletterPopupSeen", "true");
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button className="close-btn" onClick={() => setIsOpen(false)}>
          ×
        </button>
        <h2 className="section-heading">Sign up and sweeten your inbox.</h2>
        <p className="newsletter-description"  style={{ width: "500px" }}>
          Be the first to know about new creations, exclusive promotions, and
          sweet surprises baked just for you.
        </p>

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
              style={{ boxShadow: "0 8px 20px rgba(0, 0, 0, 0.25)" }}
            />
            <button
              className="newsletter-submit-button"
              type="submit"
              style={{ boxShadow: "0 8px 20px rgba(0, 0, 0, 0.25)" }}
            >
              →
            </button>
          </div>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </div>
  );
}
