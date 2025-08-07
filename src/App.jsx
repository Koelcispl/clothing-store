import Navbar from "./Components/Navbar/Navbar"
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Shop from "./Pages/Shop"
import ShopCategory from "./Pages/ShopCategory"
import Product from "./Pages/Product"
import Cart from "./Pages/Cart"
import LoginSignup from "./Pages/LoginSignup" 
import Footer from "./Components/Footer/Footer"
import men_banner from "./assets/men-banner.webp"
import women_banner from "./assets/women-banner.webp"
import kids_banner from "./assets/kid-banner.webp"
import shop_banner from "./assets/Slider-1.webp"
import ScrollToTop from "./Components/ScrollToTop";
import Checkout from './Pages/Checkout';
import ThankYou from "./Pages/ThankYou";
function App() {
 
  return (
    <div >
      <BrowserRouter>
      <ScrollToTop />
      <Navbar/>
      <Routes>
        <Route path="/" element={<Shop/>}/>
        <Route path="/shop" element={<ShopCategory category="all" heading="Our Products" banner={shop_banner} />} />
        <Route path="/all-products" element={<ShopCategory category="all" heading="Our Products" banner={shop_banner} />}/>
        <Route path="/men" element={<ShopCategory banner={men_banner} category="men" heading="Casual impact <br /> unique style"/> }/>
        <Route path="/women" element={<ShopCategory banner={women_banner}category="women" heading="Redefine your <br /> unique style"/>}/>
        <Route path="/kids" element={<ShopCategory banner={kids_banner}category="kids" heading="Stylish fashion <br> for little ones"/>}/>
        <Route path="/product" element={<Product/>}/>
        <Route path="/product/:productId" element={<Product/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="thankyou" element={<ThankYou />} />
        <Route path="/login" element={<LoginSignup/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>

    </div>
     
  )
}

export default App
