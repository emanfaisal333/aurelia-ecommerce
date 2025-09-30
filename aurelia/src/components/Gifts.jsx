import React from "react";
import styles from "../style/GiftsStyle.module.css"; 
import giftImg from "../assets/gifts.png"


export default function Gifts() {

    const handleNavigation = () => {
    const categorySection = document.getElementById("products");
        if (categorySection) {
            categorySection.scrollIntoView({ behavior: "smooth" });
        }
    };


  return (
    <section className={styles.giftSection} id="gifts">
      <div className={styles.textContainer}>
        <h2>Gifts of the season</h2>
        <p>
          Discover timeless jewelry pieces crafted to perfection. Our collection
          blends elegance and style, making it the perfect gift for your loved
          ones this season. Explore unique designs that sparkle with beauty and
          meaning.
        </p>
        <button className={styles.shopButton} onClick={handleNavigation}>SHOP GIFTS</button>
      </div>
      <div className={styles.imageContainer}>
        <img
          src={giftImg} // change to your actual image path
          alt="Jewellery gift collection"
        />
      </div>
    </section>
  );
}
