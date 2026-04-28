import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setResult("Error: Web3Forms Access Key is missing. Check your .env file.");
      setTimeout(() => setResult(""), 5000);
      return;
    }

    formData.append("access_key", accessKey);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message sent successfully!");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
    
    setTimeout(() => setResult(""), 5000);
  };
  return (
    <section className="contact section-padding" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card glass-panel">
              <Mail className="info-icon" />
              <div>
                <h4>Email</h4>
                <a href="mailto:muhammadzaheerafzal004@gmail.com">muhammadzaheerafzal004@gmail.com</a>
              </div>
            </div>
            
            <div className="info-card glass-panel">
              <Phone className="info-icon" />
              <div>
                <h4>Phone</h4>
                <a href="tel:+923442780076">+92 344 2780076</a>
              </div>
            </div>
            
            <div className="info-card glass-panel">
              <MapPin className="info-icon" />
              <div>
                <h4>Location</h4>
                <span>Faisalabad, Pakistan</span>
              </div>
            </div>
          </div>

          <form className="contact-form glass-panel" onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="How can I help you?" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn">
              Send Message <Send size={18} />
            </button>
            {result && <p className="form-result">{result}</p>}
          </form>
        </div>
      </div>
      
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Muhammad Zaheer Afzal. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
