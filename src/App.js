import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MyProvider } from "./components/context"; 


import Home from "./components/ecommerce/Home";
import Login from "./components/ecommerce/Login";
import Register from "./components/ecommerce/Register";
import Wishlist from "./components/ecommerce/Wishlist";
import Cart from "./components/ecommerce/Cart";
import Payment from "./components/Payment";
import BrandwiseProducts from "./components/BrandwiseProducts";
import ViewProduct from "./components/ViewProduct";
import Settings from "./components/ecommerce/settings";
import Admin from "./components/ecommerce/Admin";
import Adminlogin from "./components/ecommerce/Adminlogin";
import Detail from "./components/Detail";
import Peoplecard from "./components/Peoplecard";
import Card from "./components/Card";

function App() {
  return (
    <MyProvider> 
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/products/:brandname" element={<BrandwiseProducts />} />
          <Route path="/product/:productId" element={<ViewProduct />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/adminlogin" element={<Adminlogin />} />
          <Route path="/Detail" element={<Detail />} />
         <Route path="/Peoplecard" element={<Peoplecard />} />
<Route path="/Card" element={<Card />} />

        </Routes>
      </BrowserRouter>
    </MyProvider>
  );
}

export default App;
