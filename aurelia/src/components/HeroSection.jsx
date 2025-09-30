import React from 'react';
import heroImage from "../assets/heroImage.png";
import styles from "../style/HeroImageStyle.module.css"; 

export default function HeroSection() {

  const handleNavigation = () => {
    const section = document.getElementById("products");
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
    };

  return (
    <div className={styles.heroContainer} id='home'>
      <img src={heroImage} alt="Hero" className={styles.heroImage} />
      <div className={styles.heroText}>
        <h1 className={styles.title}>the autumn equinox</h1>
        <p className={styles.subtitle}>
          When the leaves begin to fall, so do our new releases for the season.
        </p>
        <button className={styles.shopButton} onClick={handleNavigation}>SHOP NOW</button>
      </div>
    </div>
  );
}
