import React, { useState, createContext } from "react";

export const CartProvider = createContext();

function CartContext({children}) {
  const [cart, setCart] = useState([]);
   
  return (
    <CartProvider.Provider value={{cart, setCart}} >
      {children}
    </CartProvider.Provider>
  );
}


export default CartContext;
