// import React from "react";
import "./Contact.css";
import { FaLocationDot } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <p>WE ARE HERE TO HELP</p>
        <h1>Contact <span>Us</span></h1>
        <h3>Have a question? We'd love to hear from you.</h3>
      </section>

      {/* Contact Content */}
      <section className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p className="contact-description">
            Whether you have a question about our products,
            orders or anything else, our team is ready to help.
          </p>

          <div className="contact-info-card">
            <div className="contact-icon"><FaEnvelope /></div>
            <div>
              <h3>Email Us</h3>
              <p>support@hbfashion.com</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon"><FaPhone /></div>
            <div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon"><FaLocationDot /></div>
            <div>
              <h3>Visit Us</h3>
              <p>Lucknow, Uttar Pradesh, India</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-input-group">
                <label>Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="contact-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-input-group">
              <label>Subject</label>
              <input
                type="text"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Your Message</label>
              <textarea
                rows="5"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button type="submit">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
