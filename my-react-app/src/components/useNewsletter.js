import { useState } from "react";

export default function useNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(""); // names a line of the newsletter text
  const [isSending, setIsSending] = useState(false);

  const signUp = async (e) => {
    e.preventDefault();
    const website = e.target.elements.website.value;
    setIsSending(true);
    setStatus("sending");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      setStatus(response.ok ? "sent" : response.status === 400 ? "badEmail" : "failed");
      if (response.ok) setEmail("");
    } catch {
      setStatus("failed");
    }
    setIsSending(false);
  };

  return { email, setEmail, status, isSending, signUp };
}
