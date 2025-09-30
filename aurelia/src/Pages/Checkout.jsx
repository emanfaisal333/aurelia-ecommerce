import React, { useEffect, useState } from "react";
import styles from "../style/Checkout.module.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OrderConfirmationModal from "../components/OrderConfirmationModal";
import { useCart } from "../Context/CartContext";
import axios from "axios";

export default function Checkout() {
  // const [shippingMethod, setShippingMethod] = useState("shipment");
  const { cartItems, clearCart } = useCart();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [order, setOrder] = useState("");
  const [showOrderOpen, setShowOrderOpen] = useState("");

  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0 );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity, 0 );

  const shipping = cartItems.length > 0 ? 200 : 0;
  const total = subTotal + shipping;

  const placeOrder = async () => {

    try {
      const token = localStorage.getItem("token");
      const order = {
        name,
        email,
        phone,
        address,
        city,
        postalCode,
        total,
        totalItems,
        cartItems,
      };

       if (!name || !email || !phone || !address || !city || !postalCode) {
        alert("Please fill in all required fields.");
        return;
      }

      const phoneRegex = /^[0-9]{11}$/; // only digits, exactly 11
        if (!phoneRegex.test(phone)) {
          alert("Phone number must be exactly 11 digits.");
          return;
      }

      if (cartItems.length === 0) {
        alert("Your cart is empty.");
        return;
      }

      const response = await axios.post(`/order/placeOrder`, order, {
        headers : { Authorization: `Bearer ${token}` },
      } );

      alert("Order placed successfully.");
      setName('');
      setAddress('');
      setEmail('');
      setPhone('');
      setCity('');
      setPostalCode('');
      setOrder(response.data);
      setShowOrderOpen(true);
      clearCart();
    } catch (error) {
      console.log("Error while checking out");
      alert("Failed to place order.");
    }
  };

  const autofill = async() => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
          return;
      }

      const response = await axios.get('http://localhost:5000/user/profile', {
        headers : { Authorization: `Bearer ${token}` },
      })

      const user = response.data;
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setAddress(user.address || "");
      setCity(user.city || "");
      setPostalCode(user.postalCode || "");

      
    } catch (error) {
      console.log("Error while fetching user info:", error );
    }//try-catch

  }

  useEffect(() => {
    autofill();
  }, [])

  return (
    <>
      {/* <Navbar /> */}
      <div className={styles.checkoutContainer}>
        {/* Left Form Section */}
        <div className={styles.checkoutForm}>
          {/* My Information */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>My Information</h3>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            
            <div className={styles.row}>
              {/* <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <input
                type="text"
                placeholder="Postal Code"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
              /> */}
            </div>
          </div>

          {/* Shipping Method */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>
              Payment Method
            </h3>
            <div className={styles.radioGroup}>
              <label>
                {/* <input
                  type="radio"
                  name="shipping"
                  
                /> */}
                Cash on Delivery
              </label>
              {/* <label>
                <input
                  type="radio"
                  name="shipping"
                  value="inPerson"
                  disabled
                  checked={shippingMethod === "inPerson"}
                  onChange={() => setShippingMethod("inPerson")}
                />
                In person
              </label> */}
            </div>
          </div>

          {/* Shipping Details */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Shipping Details</h3>
            <div className={styles.autofill}>
              <input type="text" placeholder="Shipping Address" value={address}
                onChange={(e) => setAddress(e.target.value)} />
                
              {/* <span className={styles.autofillText}>
                Autofill with My Information
              </span> */}
            </div>
            <div className={styles.row}>
               <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Postal Code"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Confirm Button */}
          <div className={styles.section}>
            <button className={styles.purchaseBtn} onClick={placeOrder}>
              Place Order
            </button>
          </div>
        </div>

        {/* Right Order Section */}
        <div className={styles.orderSummaryWrapper}>
          <div className={styles.orderSummary}>
            <h3 className={styles.summaryTitle}>Your Cart</h3>

            {/* Cart Items List */}
            <div className={styles.cartItemsList}>
              {cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <div key={index} className={styles.cartItemBox}>
                    <img
                      src={`${item.image}`}
                      alt={item.name}
                      className={styles.itemImage}
                    />
                    <div className={styles.itemDetails}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.itemQty}>
                        Qty: {item.quantity}
                      </span>
                    </div>
                    <div className={styles.itemPrice}>
                      PKR {item.price * item.quantity}
                    </div>
                  </div>
                ))
              ) : (
                <p>Your cart is empty.</p>
              )}
            </div>

            {/* Summary Box */}
            <div className={styles.summaryBox}>
              <div className={styles.summaryRow}>
                <span>Items:</span>
                <span>
                  {cartItems.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              </div>
              <div className={styles.summaryRow}>
                <span>Subtotal:</span>
                <span>PKR {subTotal}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping:</span>
                <span>PKR {shipping}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total:</span>
                <p>PKR {total}</p>
              </div>
            </div>
          </div>
        </div>

      </div>

        <OrderConfirmationModal isOpen={showOrderOpen} onClose={()=>setShowOrderOpen(false)}  order={order} />
    </>
  );
}
