import React, { useState } from "react";

function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${form.name}! We received your message.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", textAlign: "center" }}>
      <h1 style={{ color: "#0077b6" }}>Contact Us</h1>
      <p style={{ fontSize: "18px" }}>We’d love to hear from you!</p>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            minHeight: "120px",
          }}
        ></textarea>
        <button
          type="submit"
          style={{
            background: "#0077b6",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Send Message
        </button>
      </form>

      <div style={{ marginTop: "30px" }}>
        <h3 style={{ color: "#023e8a" }}>Our Contact Info</h3>
        <p>Email: support@dairydelights.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Address: Dairy Delights HQ, Delhi, India</p>
      </div>
    </div>
  );
}

export default ContactUs;
