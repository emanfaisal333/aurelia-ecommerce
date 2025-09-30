import React from "react";
import styles from "../style/CategorySectionStyle.module.css";
import necklaceImg from "../assets/necklace.png";
import earringsImg from "../assets/earings.png";
import braceletImg from "../assets/bracelets.png";
import charm from "../assets/charm.png"
import { useNavigate } from "react-router-dom";

export default function CategorySection() {

  const navigate = useNavigate();

  const categories = [
    { name: "Necklace", image: necklaceImg },
    { name: "Earrings", image: earringsImg },
    { name: "Bracelet", image: braceletImg },
    { name: "Charm", image: charm },
  ];

  const handlecategory = (category) => {

    navigate(`/products/${category}`);  
     window.scrollTo({ top: 0, behavior: "auto" });
  }

  return (
    <section className={styles.container} id="products">
      <h2 className={styles.title}>Shop by category</h2>
      <p className={styles.subtitle}>Indulge in what we offer.</p>

      <div className={styles.grid}>
        {categories.map((cat, index) => (
          <div key={index} className={styles.card} onClick={()=> handlecategory(cat.name)}  style={{ cursor: "pointer" }}>
            <img src={cat.image} alt={cat.name} className={styles.image} />
            <p className={styles.label}>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
