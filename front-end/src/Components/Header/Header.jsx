import React, { useState } from "react";
import "./header.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCar, faEnvelope, faHouse, faInfoCircle, faUser } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLinkClick = () => {
    setMenuOpen(false); // يسد المينيو فالموبايل
  };

  return (
    <>
      <header className="header">
        <div className="container">

          {/* LOGO */}
          <div className="logo">
            <Link to="/">SENS CARS</Link>
          </div>

          {/* NAV */}
          <nav className={`nav ${menuOpen ? "active" : ""}`}>
            <ul className="nav-menu">
              <li>
                <Link to="/" onClick={handleLinkClick}>
                  <FontAwesomeIcon icon={faHouse} /> Accueil
                </Link>
              </li>

              <li>
                <Link to="/voitures" onClick={handleLinkClick}>
                  <FontAwesomeIcon icon={faCar} /> Voitures
                </Link>
              </li>

              <li>
                <a href="#apropose" onClick={handleLinkClick}>
                  <FontAwesomeIcon icon={faInfoCircle} /> À propos
                </a>
              </li>

              <li>
                <a href="#contact" onClick={handleLinkClick}>
                  <FontAwesomeIcon icon={faEnvelope} /> Contact
                </a>
              </li>
            </ul>

            {/* ACTIONS */}
            <div className="nav-actions">
              <button 
                className="btn-login"
                onClick={() => {
                  navigate('/login');
                  setMenuOpen(false);
                }}
              >
                <FontAwesomeIcon icon={faUser} /> Se connecter
              </button>
            </div>
          </nav>

          {/* HAMBURGER */}
          <div 
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </div>

        </div>
      </header>

      {/* OVERLAY */}
      <div 
        className={`nav-overlay ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>
    </>
  );
}

export default Header;