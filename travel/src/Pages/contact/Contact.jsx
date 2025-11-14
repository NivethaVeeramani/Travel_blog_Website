
import "./contact.css";

export default function ContactPage() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Me</h1>
      <p className="contact-description">
        Have any questions, suggestions, or collaboration ideas? Feel free to reach out!
      </p>

      <div className="contact-form">
        <input type="text" className="contact-input" placeholder="Your Name" />
        <input type="email" className="contact-input" placeholder="Your Email" />
        <textarea className="contact-textarea" placeholder="Your Message"></textarea>
        <button className="contact-button">Send Message</button>
      </div>

      <div className="contact-social">
        <h2>Follow Me</h2>
        <div className="social-icons">
          <a href="https://www.facebook.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-facebook-square"></i>
          </a>
          <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram-square"></i>
          </a>
          <a href="https://www.pinterest.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-pinterest-square"></i>
          </a>
          <a href="https://www.twitter.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter-square"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
