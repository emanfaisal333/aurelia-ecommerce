import React, { useEffect, useState } from "react";
import styles from "../style/NecklaceSectionStyle.module.css";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function NecklaceSection() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [sortOrder, setSortOrder] = useState(""); // sorting state
  const { category } = useParams();
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `/jewelry/getProducts/${category}`
      );
      setProducts(response.data);
    } catch (error) {
      console.log("Error while Fetching");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category]);

  const handleProductNavigation = (id) => {
    navigate(`/productDetail/${id}`);
  };

  // Filter by search term
  // let filteredProducts = products.filter((product) =>
  //   product.name.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  // Instead of directly filtering:
  console.log("Products in state:", products);

let filteredProducts = Array.isArray(products)
  ? products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  : [];


  // Apply sorting
  if (sortOrder === "lowToHigh") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOrder === "highToLow") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <section className={styles.container}>
      {/* Header Row */}
      <div className={styles.header}>
        <h2 className={styles.title}>{category}</h2>
        <p className={styles.subtitle}>
          With new beginnings come more elegance.
        </p>

        {/* Search Bar & Sort */}
        <div className={styles.controls}>
          <div className={styles.searchBarWrapper}>
            <input
              type="text"
              placeholder="Search products..."
              className={styles.searchBar}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className={styles.sortDropdown}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="" >Sort by Price</option>
            <option value="lowToHigh">Low to High</option>
            <option value="highToLow">High to Low</option>
          </select>
        </div>
      </div>

      <div className={styles.grid}>
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((product, index) => (
            <div
              key={index}
              className={styles.card}
              onClick={() => handleProductNavigation(product._id)}
            >
              <img
                src={product.image}
                alt={product.name}
                className={styles.image}
              />
              <p className={styles.productName}>{product.name}</p>
              <p className={styles.price}>PKR {product.price}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
