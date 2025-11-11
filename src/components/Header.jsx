import React from "react";

const Header = () => {
  const scrollToOrder = () => {
    document
      .getElementById("order-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-pink-600">Yang Sun</h1>
          </div>
          <div className="hidden md:block">
            <nav className="flex items-center space-x-4">
              <button
                onClick={scrollToOrder}
                className="px-4 py-2 text-white bg-pink-500 rounded-full hover:bg-pink-600 transition-colors duration-300 shadow-lg"
              >
                Đặt Hàng Ngay
              </button>
            </nav>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <span className="animate-bounce text-red-600 text-2xl">👉</span>
            <button
              onClick={scrollToOrder}
              className="px-3 py-1.5 text-sm text-white bg-red-600 rounded-full hover:bg-red-700 transition duration-300 shadow-lg animate-pulse"
            >
              Đặt Hàng
            </button>
            <span className="animate-bounce text-red-600 text-2xl">👈</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
