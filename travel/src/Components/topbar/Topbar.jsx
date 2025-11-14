import { Link } from "react-router-dom";
import "./topbar.css";

export default function Topbar() {
  const user = true;
  return (
    <div className="top">
      <div className="topLeft">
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
      <div className="topCenter">
        <ul className="topList">
          <li className="topListItem">
            <Link className="link" to="/">
              HOME
            </Link>
          </li>
          <li className="topListItem">
            <Link className="link" to="/aboutpage">
              ABOUT
            </Link>
          </li>
          <li className="topListItem">
          <Link className="link" to="/Contact">
              CONTACT
            </Link>
          </li>
          <li className="topListItem">
            <Link className="link" to="/write">
              WRITE
            </Link>
          </li>
          <li className="topListItem">
          <Link className="link" to="/Login">
              LOGIN
            </Link>
          </li>
          {/* {user && <li className="topListItem">LOGOUT</li>} */}
        </ul>
      </div>
      <div className="topRight">
        {user ? (
          <Link className="link" to="/settings">
            <img
              className="topImg"
              src="https://images.pexels.com/photos/29180804/pexels-photo-29180804/free-photo-of-woman-photographing-urban-street-in-london.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt=""
            />
          </Link>
        ) : (
          <ul className="topList">
            <li className="topListItem">
              <Link className="link" to="/login">
                LOGIN
              </Link>
            </li>
            <li className="topListItem">
              <Link className="link" to="/register">
                REGISTER
              </Link>
            </li>
          </ul>
        )}
        {/* <i className="topSearchIcon fas fa-search"></i> */}
      </div>
    </div>
  );
}