import React from "react";
import styles from "../style/QuantitySelector.module.css";

export default function QuantitySelector({ quantity, onIncrease, onDecrease, available  }) {
  return (
    <div className={styles.container}>
      <button className={styles.btn} onClick={onDecrease}   disabled={quantity <= 1}>-</button>
      <span className={styles.quantity}>{quantity}</span>
      <button className={styles.btn} onClick={onIncrease} disabled={available && quantity >= available}>+</button>
    </div>
  );
}
