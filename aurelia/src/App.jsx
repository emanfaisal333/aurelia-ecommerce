import SignUp from "./Pages/SignUp"
import Login from "./Pages/Login"
import LandingPage from "./Pages/LandingPage"
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NecklacePage from "./Pages/NecklacePage"
import ProductDetails from "./components/ProductDetails"
import Checkout from "./Pages/Checkout";
import Info from "./components/Info";
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import Gifts from "./components/Gifts";
import Layout from "./components/Layout";
import CategorySection from "./components/CategorySection";
import OrderHistory from "./components/OrderHistory";

function App() {
 

  return (
    <>

      <Router>
        <Layout>
        {/* <Navbar /> */}
        <Routes>
          <Route path="/signUp"  element={<SignUp/>} />
          <Route path="/login"  element={<Login/>} />
          <Route path="/"  element={<LandingPage/>} />
          <Route path="/category"  element={<CategorySection/> } />
          <Route path="/aboutus"  element={<AboutUs/>} />
          <Route path="/gifts"  element={<Gifts/>} />
          <Route path="/info"  element={<Info/>} />
          <Route path="/products/:category"  element={<NecklacePage/>} />
          <Route path="/productDetail/:id"  element={<ProductDetails/>} />
          <Route path="/checkout"  element={<Checkout/>} />
          <Route path="/orderHistory"  element={<OrderHistory/>} />

        </Routes>
        </Layout>
      </Router>      
    </>
  )
}

export default App
