import React from "react";
import styles from "../style/SearchBar.module.css";

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className={styles.searchInput}
      />
    </div>
  );
}
