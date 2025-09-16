import { useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setMessage("✅ Subscribed successfully!");
      setEmail("");
    }
  };

  return (
    <form onSubmit={handleSubmit} id="subscribeForm">
      <input
        type="email"
        id="emailInput"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />
      <button type="submit">Subscribe</button>
      {message && (
        <p id="message" style={{ color: "green", marginTop: "10px" }}>
          {message}
        </p>
      )}
    </form>
  );
}
