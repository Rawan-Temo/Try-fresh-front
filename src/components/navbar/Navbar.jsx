import React, { useState } from "react";
import "./navbar.css";
import "./ul.css";
import IconButton from "../buttons/IconButton";
const Navbar = () => {
  const [isMenuClosed, setIsMenuClosed] = useState(true);

  const closeMenu = () => {
    setIsMenuClosed(!isMenuClosed);
  };
  return (
    <>
      <nav className="flex header">
        <div className="search-bar">
          <i className="fa fa-search" aria-hidden="true"></i>
        </div>
        <div className="logo" onClick={() => (window.location.href = "/")}>
          <img
            src={require("./Screenshot_2025-10-02_122721-removebg-preview.png")}
            alt=""
          />
          <img
            src={require("./Screenshot_2025-10-02_122819-removebg-preview.png")}
            alt=""
            className="logo-text"
          />
        </div>
        <div className="menu">
          <i onClick={closeMenu} class="fa-solid fa-bars-staggered"></i>
          <div className={`sidebar ${isMenuClosed ? "closed" : ""}`}>
            <div className="information">
              <div className="whatsApp info-div">
                <div class="line">
                  <i class="fas fa-phone-volume fa-fw"></i>
                  <div class="info">
                    <span>+963936093445</span>
                  </div>
                </div>
                <div class="line">
                  <i class="fas fa-map-marker-alt fa-fw"></i>
                  <div class="info">شارع الحسكة دوار السياحي</div>
                </div>
                <div class="line">
                  <i class="far fa-clock fa-fw"></i>
                  <div class="info">من الساعة 10:00 إلى 18:00</div>
                </div>
              </div>
            </div>
            <div className="socialLinks">
              <div className="social-icons">
                <div class="social-menu">
                  <ul className="">
                    <li>
                      <a href="https://github.com/sanketbodke" target="blank">
                        <i class="fab fa-whatsapp"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/imsanketbodke/"
                        target="blank"
                      >
                        <i class="fab fa-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.linkedin.com/in/sanket-bodake-995b5b205/"
                        target="blank"
                      >
                        <i class="fab fa-facebook-f"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="rights">
              <p>designed by @Core_SoftWares</p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
