import { createContext, useState, useEffect } from "react";
import { data as defaultProducts } from "./ecommerce/productData"; // ✅ import your sample products

export const myContext = createContext();

export function MyProvider({ children }) {
  const [user, setUser] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [products, setProducts] = useState(defaultProducts); // ✅ start with default data
  const [cart, setCart] = useState([]);
  const [like, setLike] = useState([]);
  const [orders, setOrders] = useState([]);

  // --- Load from localStorage ---
  useEffect(() => {
    try {
      const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const savedCurrentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
      const savedProducts = JSON.parse(localStorage.getItem("products"));
      const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
      const savedLike = JSON.parse(localStorage.getItem("like")) || [];
      const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

      setUser(savedUsers);
      setCurrentUser(savedCurrentUser);
      setCart(savedCart);
      setLike(savedLike);
      setOrders(savedOrders);

      // ✅ Use saved products if they exist, else default ones
      if (savedProducts && savedProducts.length > 0) {
        setProducts(savedProducts);
      } else {
        setProducts(defaultProducts);
        localStorage.setItem("products", JSON.stringify(defaultProducts));
      }
    } catch (err) {
      console.error("Error loading localStorage:", err);
      setProducts(defaultProducts);
    }
  }, []);

  // --- Save to localStorage ---
  
  useEffect(() => localStorage.setItem("currentUser", JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem("products", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("like", JSON.stringify(like)), [like]);
  // ✅ Only save to localStorage if there's valid data
useEffect(() => {
  if (user && Array.isArray(user)) {
    localStorage.setItem("users", JSON.stringify(user));
  }
}, [user]);

useEffect(() => {
  if (orders && Array.isArray(orders)) {
    localStorage.setItem("orders", JSON.stringify(orders));
  }
}, [orders]);


  return (
    <myContext.Provider
      value={{
        user,
        setUser,
        currentUser,
        setCurrentUser,
        products,
        setProducts,
        cart,
        setCart,
        like,
        setLike,
        orders,
        setOrders,
      }}
    >
      {children}
    </myContext.Provider>
  );
}
