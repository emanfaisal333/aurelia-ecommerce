import React, { useEffect, useState } from 'react';
import styles from '../style/ProductDetailsStyle.module.css'; 
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../Context/CartContext';
import QuantitySelector from '../components/QuantitySelector'; 
import Footer from './Footer';
import Navbar from './Navbar';
import { useNavigate } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const fetchDetails = async () => {
    
    const token = localStorage.getItem("token");
    try {
      const response = await axios.get(`/jewelry/getProduct/${id}`);
      setProduct(response.data.updatedProduct);
    } catch (error) {
      console.log("Error while fetching product");
    }
  };

  useEffect(() => {
    if (id) {
      fetchDetails();
    }
  }, [id]);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleCart = () => {
    if (product.quantity < quantity) {
      alert(`Please select a valid quantity.\nQuantity of ${product.name} : ${product.quantity}  `);
      return;
    }
    addToCart(product, quantity);
    alert("Successfully Added to Cart!.")
  };

  const handleCheckout = () => {
    if (product.quantity  < quantity) {
       alert(`Please select a valid quantity.\nQuantity of ${product.name} : ${product.quantity}  `)
      return;
    }
    addToCart(product, quantity);
    navigate('/checkout');
  }

  if (!product) {
    return (<p>Loading product...</p>);
  }

  const accordionData = [
    {
      title: 'MATERIAL',
      content: `This product is crafted using ${product.material}.`,
    },
    {
      title: 'TIPS & WARNINGS',
      content: 'Keep jewelry away from perfumes, lotions, hairsprays, and cleaning agents as these can tarnish or damage the finish. Store pieces in a soft pouch or a separate compartment to prevent scratches and tangling.',
    },
    {
      title: 'RETURN & EXCHANGE POLICY',
      content: 'You can return or exchange this product within 7 days of delivery, provided it is unused and in its original packaging.',
    }
  ];

 

  return (
    <>
      {/* <Navbar />   */}

      <div className={styles.productPage}>
        
        <div className={styles.backRow}>
          <div className={styles.backLink}  onClick={() => navigate(-1)} style={{ cursor: "pointer" }} >
              ← BACK TO SELECTION
          </div>
          
        </div>
 

        <div className={styles.mainContent}>

          <div className={styles.imageSection}>
            <img 
              src={product.image} 
              alt={product.name} 
              className={styles.productImage}
            />
          </div>

          {/* Details Section */}
          <div className={styles.detailsSection}>
            <div className={styles.topRow}>
              <h1 className={styles.productTitle}>{product.name}</h1>
              {/* <div className={styles.heartIcon}>&#x2661;</div> */}
            </div>

            <p className={styles.productPrice}>{product.price} PKR</p>
            <p className={styles.productDescription}>
              {product.description}
            </p>

            <QuantitySelector 
              quantity={quantity} 
              onIncrease={() => setQuantity(quantity + 1)} 
              onDecrease={() => setQuantity(quantity > 1 ? quantity - 1 : 1)} 
            />

            <button className={styles.buyButton} onClick={handleCheckout}   disabled={product.quantity === 0}>
              BUY NOW
            </button>

            <button className={styles.addedButton} onClick={handleCart} disabled={product.quantity === 0} >
              ADD TO CART
            </button>

           {product.quantity === 0 ? (
              <p style={{ color: 'red', marginTop: '0.5rem' }}>Out of stock</p>
            ) : product.quantity <= 5 ? (
              <p style={{ color: 'orange', marginTop: '0.5rem' }}>
                Hurry! Only {product.quantity} left in stock.
              </p>
            ) : 
            null
            }

            

            {/* Accordion */}
            {accordionData.map((item, index) => (
              <div key={index} className={styles.accordionItem}>
                <div
                  className={styles.accordionHeader}
                  onClick={() => toggleAccordion(index)}
                >
                  <span>{item.title}</span>
                  <span className={`${styles.icon} ${activeAccordion === index ? styles.rotated : ''}`}>&#x2304;</span>
                </div>
                <div className={`${styles.accordionContent} ${activeAccordion === index ? styles.open : ''}`}>
                  <p>{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </>
  );
};

export default ProductDetails;
