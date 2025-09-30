import React from "react";
import styles from "../style/CartModalStyle.module.css";
import { useCart } from "../Context/CartContext";
import { FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import QuantitySelector from "../components/QuantitySelector";

export default function CartModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const hasItems = cartItems && cartItems.length > 0;
  const navigate = useNavigate();

  const handleCheckoutNavigation = () => {
    onClose();
    navigate("/checkout");
  };

   const handleStartShopping = () => {
    navigate("/");
    onClose();
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = hasItems ? 200 : 0; 
  const total = subtotal + shipping;

  return (
    <div className={styles.overlay}>
      <div className={styles.cartDrawer}>
        <button className={styles.closeBtn} onClick={onClose}>
          ✕
        </button>
        <h2 className={styles.title}>Your Cart</h2>

        {!hasItems ? (
          <div className={styles.emptyWrapper}>
            <p className={styles.empty}>Your cart is empty</p>
            <button
              className={styles.continueBtn}
              onClick={handleStartShopping}
            >
              Continue Shopping
            </button>
          </div>

        ) : (
          <>
            {/* Scrollable items */}
            <div className={styles.cartContent}>
              {cartItems.map((item, index) => (
                <div key={index} className={styles.cartItem}>
                  <img
                    src={`${item.image}`}
                    alt={item.name}
                    className={styles.itemImage}
                  />
                  <div className={styles.itemDetails}>
                    <div className={styles.itemHeader}>
                      <h4>{item.name}</h4>
                      <button
                        className={styles.trashBtn}
                        onClick={() => removeFromCart(item._id)}
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                    <p>{item.price} PKR</p>
                    

                    {/* Quantity Selector */}
                   <QuantitySelector
                      quantity={item.quantity}
                      available={item.available} 
                      onDecrease={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      onIncrease={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Sticky Footer */}
            <div className={styles.footerWrapper}>
              <div className={styles.footer}>
                <div className={styles.summaryRow}>
                  <span>Items:</span>
                  <span>{totalItems}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Subtotal:</span>
                  <span>PKR {subtotal}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Shipping:</span>
                  <span>PKR {shipping}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total:</span>
                  <strong>PKR {total}</strong>
                </div>
              </div>

              <div className={styles.checkoutWrapper}>
                <button
                  className={styles.checkoutBtn}
                  onClick={handleCheckoutNavigation}
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
