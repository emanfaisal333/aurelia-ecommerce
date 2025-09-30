import React from 'react'
import styles from "../style/FooterStyle.module.css"
import { HashLink } from "react-router-hash-link";

export default function Footer() {
  return (

    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        
        
        <div className={styles.footerSection}>
          <h3>Shop</h3>
          {/* <ul> */}
             <HashLink smooth to="/#products" className={styles.links}>Necklces</HashLink> <br />
             <HashLink smooth to="/#products" className={styles.links}>Bracelets</HashLink> <br />
             <HashLink smooth to="/#products" className={styles.links}>Earrings</HashLink> <br />
             <HashLink smooth to="/#products" className={styles.links}>Charms</HashLink> <br />
            {/* <li><a href="#products">Necklaces</a></li>
            <li><a href="#products">Bracelets</a></li>
            <li><a href="#products">Earrings</a></li>
            <li><a href="#products">Charms</a></li> */}
          {/* </ul> */}
        </div>

        <div className={styles.footerSection}>
          <h3>Company</h3>
          <ul>
            {/* <li><a href="#aboutus">About Us</a></li> */}
            <HashLink smooth to="/#aboutus" className={styles.links}>About Us</HashLink> <br />
            {/* <li><a href="#">Careers</a></li> */}
            {/* <li><a href="#">Press</a></li> */}
          </ul>
        </div>

        
        <div className={styles.footerSection}>
          <h3>Details</h3>
          <ul>
            <HashLink smooth to="/orderHistory" className={styles.links}>Order History</HashLink> <br />
          
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3>Aesthetic</h3>
          <ul>
            <HashLink smooth to="/#gifts" className={styles.links}>Gifts</HashLink> <br />
            <HashLink smooth to="/#info" className={styles.links}>Autumn</HashLink>
          </ul>
        </div>

        

        {/* Subscribe Section */}
        <div className={styles.footerSubscribe}>
          <h2>Stay in the loop</h2>
          <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
          
          <form className={styles.subscribeForm}>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">SUBSCRIBE</button>
          </form>

          <div className={styles.socialIcons}>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className={styles.footerBottom}>
        <p>© 2025 Your Store. All rights reserved.</p>
        <div className={styles.footerLinks}>
          <a href="#">aurelia@gmail.com</a>
          <a href="#">0322-1119999</a>
        </div>
      </div>
    </footer>
  );
}

