import React, { useEffect, useState } from "react";
import styles from "../style/OrderHistoryStyle.module.css";
import axios from "axios";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [filter, setFilter] = useState("pending"); // Default: show pending
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsLoggedIn(false);
      setLoading(false);
      return;
    }

    setIsLoggedIn(true);

    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/order/getOrders`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setOrders(response.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
 
    fetchOrders();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!isLoggedIn) {
    return <p className={styles.empty}> Please login to view your orders.</p>;
  }

  // Filter orders based on toggle
  const filteredOrders = orders.filter((order) => order.status === filter);

  const toggleExpand = (id) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  return (
    <div className={styles.historyContainer} id="orderhistory">
      <h2 className={styles.title}>Order History</h2>

      {/* Toggle buttons */}
      <div className={styles.toggleTabs}>
        <button
          className={`${styles.tab} ${
            filter === "pending" ? styles.activeTab : ""
          }`}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={`${styles.tab} ${filter === "shipped" ? styles.activeTab : ""}`}
          onClick={() => setFilter("shipped")}
        >
          Shipped
        </button>
        <button
          className={`${styles.tab} ${filter === "delivered" ? styles.activeTab : ""}`}
          onClick={() => setFilter("delivered")}
        >
          Delivered
        </button>
        <button
          className={`${styles.tab} ${
            filter === "completed" ? styles.activeTab : ""
          }`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <p className={styles.empty}>No {filter} orders found.</p>
      ) : (
        <div className={styles.orderList}>
          {filteredOrders.map((order) => (
            <div key={order._id} className={styles.orderCard}>
              {/* Order summary row */}
              <div
                className={styles.orderSummary}
                onClick={() => toggleExpand(order._id)}
              >
                <div >
                  <p>
                    <strong>Order ID:</strong> {order._id}
                  </p>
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
                  <p>
                    <strong>Customer:</strong> {order.name}
                  </p>
                </div>
                <div>
                  <p>
                    <strong>Total:</strong> {order.total} PKR
                  </p>
                  <p
                    className={`${styles.orderStatus} ${
                      order.status === "completed" ? styles.completed : styles.pending
                    }`}
                  >
                    {order.status}
                  </p>

                </div>
                <div className={styles.arrowIcon}>
                  {expandedOrder === order._id ? (
                    <FiChevronUp />
                  ) : (
                    <FiChevronDown />
                  )}
                </div>
              </div>

              {/* Expanded details */}
                          {/* Expanded details */}
              {expandedOrder === order._id && (
                <div className={styles.orderDetails}>
                  <p>
                    <strong>Email:</strong> {order.email}
                  </p>
                  <p>
                    <strong>Address:</strong> {order.address}
                  </p>
                  

                  <h4>Items:</h4>
                  {order.cartItems.map((item, idx) => (
                    <div key={idx} className={styles.itemCard}>
                      <img
                        src={item.image || "https://via.placeholder.com/80"}
                        alt={item.name}
                        className={styles.itemImage}
                      />
                      <div className={styles.itemRow}>
                        <div className={styles.itemInfo}>
                           <span className={styles.itemName}>{item.name}</span>
                        <span className={styles.itemQuantity}>x{item.quantity}</span>
                        <span className={styles.itemPrice}>{item.price} PKR</span>
                        </div>
                       
                      </div>
                    </div>
                  ))}
                  
                </div>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  );
}


