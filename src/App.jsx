import React from "react";
import "./App.css";
import About from "./components/About";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="bg-pink-50 min-h-screen font-sans text-gray-800">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Testimonials />
        <OrderForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
