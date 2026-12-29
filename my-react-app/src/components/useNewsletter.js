import { useState } from "react";

export default function useNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const signUp = async (e) => {
    e.preventDefault();
    const website = e.target.elements.website.value;
    setIsSending(true);
    setStatus("Submitting...");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const { message } = await response.json();
      setStatus(message);
      if (response.ok) setEmail("");
    } catch {
      setStatus("Could not sign you up. Please try again later.");
    }
    setIsSending(false);
  };

  return { email, setEmail, status, isSending, signUp };
}
