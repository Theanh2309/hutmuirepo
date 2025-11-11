import React from "react";
import useCountdown from "../hooks/useCountdown";

const CountdownTimer = ({ initialMinutes }) => {
  const [minutes, seconds] = useCountdown(initialMinutes);

  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = seconds.toString().padStart(2, "0");

  return (
    <div className="flex items-center justify-center space-x-2 sm:space-x-4 my-4">
      <div className="text-center bg-white/50 backdrop-blur-sm p-2 rounded-lg shadow-inner w-20 sm:w-24">
        <span className="text-3xl sm:text-5xl font-bold text-pink-600">
          {formattedMinutes}
        </span>
        <p className="text-xs sm:text-sm text-pink-800">Phút</p>
      </div>
      <span className="text-3xl sm:text-5xl font-bold text-pink-600">:</span>
      <div className="text-center bg-white/50 backdrop-blur-sm p-2 rounded-lg shadow-inner w-20 sm:w-24">
        <span className="text-3xl sm:text-5xl font-bold text-pink-600">
          {formattedSeconds}
        </span>
        <p className="text-xs sm:text-sm text-pink-800">Giây</p>
      </div>
    </div>
  );
};

const Hero = () => {
  const scrollToOrder = () => {
    document
      .getElementById("order-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-br from-pink-100 to-rose-200 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <svg
          className="absolute left-1/2 -translate-y-1/2 -translate-x-1/2"
          width="1360"
          height="1360"
          fill="none"
          viewBox="0 0 1360 1360"
        >
          <path
            fill="url(#gradient)"
            d="M680 1360c375.62 0 680-304.38 680-680S1055.62 0 680 0 0 304.38 0 680s304.38 680 680 680z"
          ></path>
          <defs>
            <radialGradient
              id="gradient"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(0 680 -680 0 680 680)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#fda4af"></stop>
              <stop offset="1" stopColor="#f9a8d4" stopOpacity="0"></stop>
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-pink-800 tracking-tight">
              BÉ THỞ DỄ DÀNG - MẸ AN TÂM
            </h2>
            <p className="mt-4 text-lg text-pink-700 max-w-xl mx-auto lg:mx-0">
              Với máy hút mũi Yang Sun, nỗi lo bé bị ngạt mũi, khó thở sẽ tan
              biến. Thiết kế an toàn, lực hút dịu nhẹ, giúp bé yêu thoải mái
              ngay tức thì.
            </p>
            <div className="mt-8 p-6 bg-rose-500/80 backdrop-blur-lg rounded-xl shadow-2xl max-w-md mx-auto lg:mx-0">
              <h3 className="text-xl font-bold text-white text-center animate-pulse">
                ƯU ĐÃI CHỚP NHOÁNG!
              </h3>
              <p className="text-center text-white text-sm">Chỉ còn lại</p>
              <CountdownTimer initialMinutes={30} />
              <div className="flex items-center justify-center space-x-4 mt-4">
                <span className="text-2xl text-gray-200 line-through">
                  300.000đ
                </span>
                <span className="text-4xl font-bold text-yellow-300">
                  149.000đ
                </span>
              </div>
            </div>

            <div className="mt-8">
              <span className="animate-bounce text-red-600 text-2xl">👇</span>
              <button
                onClick={scrollToOrder}
                className="w-full max-w-xs mx-auto lg:mx-0 flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-pink-600 hover:bg-pink-700 transform hover:scale-105 transition-all duration-300 md:text-lg"
              >
                ĐẶT MUA NGAY - GIẢM 50%
              </button>
              <span className="animate-bounce text-red-600 text-2xl">👆</span>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <img
              src="/hutmui.jpg"
              alt="Máy hút mũi trẻ em Yang Sun"
              className="rounded-full shadow-2xl border-8 border-white object-cover w-80 h-80 sm:w-96 sm:h-96"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
