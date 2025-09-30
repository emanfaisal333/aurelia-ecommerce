import React, { useState, useEffect } from "react";
import { FaShoppingBag, FaBars, FaTimes } from "react-icons/fa";
import { useCart } from "../Context/CartContext";
import styles from "../style/NavbarStyle.module.css";
import CartModal from "./CartModal";
import Login from "../Pages/Login";
import SignUp from "../Pages/SignUp";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false); 
  const { cartItems } = useCart();
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    if (!token) {
      alert("Already logged out.");
      return;
    }
    localStorage.removeItem("token");
    setToken(null);
    alert("Logged out successfully!");
    navigate("/");
  };

  const handleOrders = () => {
    navigate("/orderHistory");
  };

   const handleNavigate = () => {
    navigate("/");
  };

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("token"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <nav className={styles.navbar}>
      {/* Hamburger (only visible on small screens) */}
      <div className={styles.hamburger} onClick={() => setDrawerOpen(true)}>
        <FaBars />
      </div>

      {/* Left links (desktop) */}
      <div className={styles.navbarLeft}>
        <HashLink smooth to="/#home">HOME</HashLink>
        <HashLink smooth to="/#products">CATEGORIES</HashLink>
        <HashLink smooth to="/#aboutus">ABOUT US</HashLink>
        <HashLink smooth to="/#gifts">GIFTS</HashLink>
        <HashLink smooth to="/#info">AUTUMN</HashLink>
         <HashLink smooth to="/orderhistory">ORDER HISTORY</HashLink>
      </div>

      {/* Logo */}
      <div className={styles.navbarLogo} onClick={handleNavigate}>AURELIA</div>

      {/* Right (desktop) */}
      <div className={styles.navbarRight}>
        <div className={styles.cartWrapper} onClick={() => setIsCartOpen(true)}>
          <FaShoppingBag className={styles.icon} />
          {totalQuantity > 0 && (
            <span className={styles.cartBadge}>{totalQuantity}</span>
          )}
        </div>

        {/* {token && (
          <button className={styles.logoutBtn} onClick={handleOrders}>
            ORDER HISTORY
          </button>
        )} */}

        {!token && (
          <button className={styles.logoutBtn} onClick={() => setShowModal(true)}>
            LOGIN
          </button>
        )}

        {token && (
          <button className={styles.logoutBtn} onClick={handleLogout}>
            LOGOUT
          </button>
        )}
      </div>

      {/* Drawer (for mobile) */}
      <div className={`${styles.drawer} ${drawerOpen ? styles.open : ""}`}>
        <div className={styles.drawerHeader}>
          <span className={styles.drawerLogo}>AURELIA</span>
          <FaTimes className={styles.closeIcon} onClick={() => setDrawerOpen(false)} />
        </div>
        <div className={styles.drawerLinks}>
          <HashLink smooth to="/#home" onClick={() => setDrawerOpen(false)}>HOME</HashLink>
          <HashLink smooth to="/#products" onClick={() => setDrawerOpen(false)}>CATEGORIES</HashLink>
          <HashLink smooth to="/#aboutus" onClick={() => setDrawerOpen(false)}>ABOUT US</HashLink>
          <HashLink smooth to="/#gifts" onClick={() => setDrawerOpen(false)}>GIFTS</HashLink>
          <HashLink smooth to="/#info" onClick={() => setDrawerOpen(false)}>AUTUMN</HashLink>

          <div className={styles.drawerActions}>
            <div onClick={() => { setIsCartOpen(true); setDrawerOpen(false); }}>
              🛒 Cart ({totalQuantity})
            </div>
            {token ? (
              <>
                <button onClick={() => { handleOrders(); setDrawerOpen(false); }}>Order History</button>
                <button onClick={() => { handleLogout(); setDrawerOpen(false); }}>Logout</button>
              </>
            ) : (
              <button onClick={() => { setShowModal(true); setDrawerOpen(false); }}>Login</button>
            )}
          </div>
        </div>
      </div>

      {/* Cart Modal */}
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      {showModal && (
        <SignUp
          onClose={() => setShowModal(false)}
          onSwitchToLogin={() => {
            setShowModal(false);
            setShowLogin(true);
          }}
        />
      )}
      {showLogin && !showModal && (
        <Login
          onClose={() => setShowLogin(false)}
          onSwitchToSignUp={() => {
            setShowLogin(false);
            setShowModal(true);
          }}
          onLoginSuccess={(newToken) => {
            localStorage.setItem("token", newToken);
            setToken(newToken);
            setShowLogin(false);
          }}
        />
      )}
    </nav>
  );
}


