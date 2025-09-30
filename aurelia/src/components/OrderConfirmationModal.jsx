import styles from "../style/OrderConfirmationModalStyle.module.css"; 
import { useNavigate } from "react-router-dom";

export default function OrderConfirmationModal({ isOpen, onClose, order }) {
  if (!isOpen || !order) return null;

  const navigate = useNavigate();

  const handleNavigation = () => {
    onClose();
    navigate('/');
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        {/* Close button */}
        <button className={styles.closeButton} onClick={onClose}>
          ✕
        </button>

        <div className={styles.modalHeader}>
          <h1 className={styles.thankYou}> Thank You!</h1>
          <p className={styles.subText}>
            Your order has been successfully placed.
          </p>
        </div>

        <div className={styles.modalBody}>
          {/* Left Side */}
          <div className={styles.leftColumn}>
            {/* Order Info */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Order Info</h2>
              <hr />
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <p>
                <strong>Date:</strong>{" "}
                {order.orderDate
                  ? new Date(order.orderDate).toLocaleString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "N/A"}
              </p>
            </div>

            {/* Customer Info */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Customer Info</h2>
              <hr />
              <p><strong>Name:</strong> {order.name}</p>
              <p><strong>Email:</strong> {order.email}</p>
              <p><strong>Address:</strong> {order.address}</p>
            </div>
          </div>

          {/* Right Side */}
          <div className={styles.rightColumn}>
            <div className={styles.cartSummary}>
              <h2 className={styles.sectionTitle}>Cart Summary</h2>
              <hr />
              {order.cartItems.map((item, index) => (
                <div key={index} className={styles.cartItem}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>PKR {item.price}</span>
                </div>
              ))}
              <div className={styles.cartTotal}>
                <strong>Total: PKR {order.total}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Shopping button */}
        <div className={styles.footer}>
          <button className={styles.continueBtn} onClick={handleNavigation}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
