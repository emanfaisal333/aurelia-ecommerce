
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function useCart(){
  return useContext(CartContext);
}

export function CartProvider({children}){

  const [cartItems, setCartItems] = useState(()=> {

    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  })

  // const updateQuantity = (id, newQuantity) => { setCartItems((prev) => prev.map((item) => item._id === id ? { ...item, quantity: newQuantity } : item ) ); };

    const updateQuantity = (id, newQuantity) => {
  setCartItems((prev) =>
    prev.map((item) => {
      if (item._id === id) {
        if (newQuantity > item.available) {
          alert(`Only ${item.available} item(s) available in stock.`);
          return item;
        }
        if (newQuantity < 1) return item; // prevent going below 1
        return { ...item, quantity: newQuantity };
      }
      return item;
    })
  );
};


  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cartItems");
  }


  useEffect(()=> {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems])

  const addToCart = (product, quantity) => {

    const existing  = cartItems.find((item)=> item._id === product._id );
    const availableStock = product.quantity;

    if (quantity > availableStock) {
        alert(
          `Please select a valid quantity.\nAvailable for ${product.name}: ${availableStock}`
        );
        return;
      }

    if(existing){

       if (quantity > availableStock) {
        alert(
          `You cannot add more than available quantity: ${availableStock}`
        );
        return;
      }
      const updated = cartItems.map((item)=> item._id === product._id  ?
      {
        ...item,
        quantity: quantity + item.quantity,
        price: product.price * ( item.quantity + quantity),
        // image : `http://localhost:5000/uploads/${item.image}`,
        image : `${item.image}`,
        available: availableStock,
      } :
      item
      ) 

     

      setCartItems(updated);

    }else{

      setCartItems([
        ...cartItems,
        {
          _id: product._id,
          name: product.name,
          image: product.image,
          quantity: quantity,
           available: availableStock, 
          price: product.price * quantity
        }
      ])

    }

  }

  return(

    <CartContext.Provider value={{addToCart, cartItems, updateQuantity, removeFromCart, clearCart}}>
      {children}
    </CartContext.Provider>
  )
}