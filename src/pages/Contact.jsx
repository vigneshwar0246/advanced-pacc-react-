
import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3001/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Message could not be sent.");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="section-eyebrow">WE ARE HERE FOR YOU</span>

          <h1>
            LET'S
            <br />
            <span>CONNECT.</span>
          </h1>

          <p>
            Have a question about our collection?
            Need assistance with your order?
            We'd love to hear from you.
          </p>
        </div>

        <div className="contact-hero-side">
          <span>7MINS CUSTOMER CARE</span>
          <h2>Every detail matters.</h2>
          <p>So does every conversation.</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-information">
          <span className="section-eyebrow">GET IN TOUCH</span>

          <h2>
            We're always
            <br />
            <span>happy to help.</span>
          </h2>

          <p>
            Send us your questions, feedback,
            or suggestions. Our team will be
            happy to assist you.
          </p>

          <div className="contact-info-item">
            <span className="contact-info-number">01</span>
            <div>
              <h3>Customer Support</h3>
              <p>For product and order enquiries</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span className="contact-info-number">02</span>
            <div>
              <h3>Product Assistance</h3>
              <p>For collection and watch details</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span className="contact-info-number">03</span>
            <div>
              <h3>Feedback</h3>
              <p>Share your 7MINS experience</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <span className="section-eyebrow">SEND A MESSAGE</span>

          <h2>Contact us</h2>

          <p className="contact-form-description">
            Fill in the details below and send us a message.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="form-group">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">EMAIL ADDRESS</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">SUBJECT</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">YOUR MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {status === "success" && (
              <p className="contact-success">
                Your message has been sent successfully!
              </p>
            )}

            {status === "error" && (
              <p className="contact-error">
                Unable to send your message. Please check
                whether JSON Server is running.
              </p>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? "SENDING..." : "SEND MESSAGE →"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
