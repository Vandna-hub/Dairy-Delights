import React, { useState } from "react";

function Faq() {
  // Sample FAQ data
  const faqs = [
    {
      question: "What is Dairy Delights?",
      answer:
        "Dairy Delights is an online platform where you can browse and order fresh dairy products like milk, butter, cheese, and more.",
    },
    {
      question: "How can I place an order?",
      answer:
        "Simply log in to your account, add products to your cart, and proceed to checkout.",
    },
    {
      question: "Do you offer home delivery?",
      answer:
        "Yes! We provide doorstep delivery for all our dairy products to ensure freshness and convenience.",
    },
    {
      question: "Can I track my order?",
      answer:
        "Absolutely. After placing an order, you can track its status from your account dashboard.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept credit/debit cards, UPI, net banking, and cash on delivery.",
    },
  ];

  // Toggle open/close state
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page" style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Frequently Asked Questions</h2>
      <div className="faq-list" style={{ maxWidth: "600px", margin: "20px auto" }}>
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="faq-item"
            style={{
              border: "1px solid #ccc",
              borderRadius: "6px",
              marginBottom: "10px",
              padding: "10px",
              background: "#f9f9f9",
            }}
          >
            <h3
              onClick={() => toggleFaq(index)}
              style={{ cursor: "pointer", color: "#0077b6" }}
            >
              {faq.question}
            </h3>
            {openIndex === index && <p style={{ marginTop: "5px" }}>{faq.answer}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Faq;
