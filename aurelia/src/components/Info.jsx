import React from "react";
import styles from "../style/InfoStyle.module.css"; 
import bgImage from "../assets/info.png"; 
import { useNavigate } from "react-router-dom";

const Info = () => {

  const navigate = useNavigate();

  const handleNavigation = () => {
    const categorySection = document.getElementById("aboutus");
        if (categorySection) {
            categorySection.scrollIntoView({ behavior: "smooth" });
        }
  }
  

  return (
    <div className={styles.aboutUsSection} id="info">
      
      <div
        className={styles.backgroundImageContainer}
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className={styles.imageOverlay}></div>
      </div>

  
      <div className={styles.contentContainer}>
        <div className={styles.textContent}>
          <h2 className={styles.aboutTitle}>What were we made for?</h2>
          <p className={styles.aboutText}>
           We were made to adorn life's most meaningful moments with timeless elegance.
            Each piece reflects the artistry of fine craftsmanship and the sparkle of individuality.
            Our jewellery is more than beauty—it's a symbol of love, dreams, and celebration.
            With us, every treasure is designed to be as precious and unique as you are.
          </p>
          {/* <p className={styles.aboutText}>
            Elementum sagittis vitae et leo duis. Libero nunc consequat interdum
            varius. Habitant morbi tristique senectus et netus et malesuada
            fames ac.
          </p> */}

          <button className={styles.aboutButton} onClick={handleNavigation}>About Us</button>
        </div>
      </div>
    </div>
  );
};

export default Info;
