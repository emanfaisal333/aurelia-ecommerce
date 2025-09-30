import CategorySection from "../components/CategorySection"
import Footer from "../components/Footer"
import HeroSection from "../components/HeroSection"
import Navbar from "../components/Navbar"
import Info from "../components/Info"
import ProductDetails from "../components/ProductDetails"
import NecklacePage from "./NecklacePage"
import AboutUs from "../components/AboutUs"
import Gifts from "../components/Gifts"

export default function LandingPage() {
  return (
    <>
        <HeroSection />
        <CategorySection />
        <AboutUs />
        <Gifts />
        <Info />
    </>
   
  )
}
