import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <div style={{ paddingTop: "53px" }}> {/* space for fixed navbar */}
        {children}
      </div>
      <Footer />
    </div>
  );
}
