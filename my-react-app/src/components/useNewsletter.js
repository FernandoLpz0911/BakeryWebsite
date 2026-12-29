import { useState } from "react";

export default function useNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const signUp = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const { message } = await response.json();
      setStatus(message);
      if (response.ok) setEmail("");
    } catch {
      setStatus("Could not sign you up. Please try again later.");
    }
  };

  return { email, setEmail, status, signUp };
}
