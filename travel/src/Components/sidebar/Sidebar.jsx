import { Link } from "react-router-dom"; 
import "./sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebarItem">
        <span className="sidebarTitle">ABOUT ME</span>
        <img
          src="https://images.pexels.com/photos/29180804/pexels-photo-29180804/free-photo-of-woman-photographing-urban-street-in-london.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="About Me"
        />
        <p>
          A passionate traveler and storyteller exploring the world one destination at a time.
          From hidden gems to bustling cities, I share unforgettable experiences, travel tips, and cultural insights.
          My goal is to inspire adventure seekers to step out of their comfort zones and embrace new journeys.
          Whether it hiking scenic trails or tasting exotic cuisines, I document it all.
          Join me as I turn wanderlust into reality, one trip at a time.
        </p>
      </div>

      <div className="sidebarItem">
        <span className="sidebarTitle">CATEGORIES</span>
        <ul className="sidebarList">
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Life">Life</Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Music">Music</Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Sport">Sport</Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Style">Style</Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Tech">Tech</Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Cinema">Cinema</Link>
          </li>
        </ul>
      </div>

      <div className="sidebarItem">
        <span className="sidebarTitle">FOLLOW US</span>
        <div className="sidebarSocial">
          <a href="https://www.facebook.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="sidebarIcon fab fa-facebook-square"></i>
          </a>
          <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="sidebarIcon fab fa-instagram-square"></i>
          </a>
          <a href="https://www.pinterest.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="sidebarIcon fab fa-pinterest-square"></i>
          </a>
          <a href="https://www.twitter.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <i className="sidebarIcon fab fa-twitter-square"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
