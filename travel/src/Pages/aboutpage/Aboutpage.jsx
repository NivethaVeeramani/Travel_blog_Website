import React from "react";
import "./aboutpage.css";

export default function AboutPage() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">About Me</h1>
        <img
          className="about-image"
          src="https://images.pexels.com/photos/29180804/pexels-photo-29180804/free-photo-of-woman-photographing-urban-street-in-london.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="Traveler"
        />
        <p className="about-text">
          I'm a passionate traveler and storyteller, exploring the world one
          destination at a time. From hidden gems to bustling cities, I share
          unforgettable experiences, travel tips, and cultural insights. My goal
          is to inspire adventure seekers to step out of their comfort zones and
          embrace new journeys. Whether it’s hiking scenic trails or tasting
          exotic cuisines, I document it all. Join me as I turn wanderlust into
          reality, one trip at a time.
        </p>
      </div>

      <div className="social-section">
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
