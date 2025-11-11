import React from "react";

const Footer = () => {
  return (
    <footer className="bg-rose-900 text-white">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-xl font-bold">Yang Sun Baby Care</h3>
        <p className="mt-2 text-rose-200">
          Địa chỉ: 123 Đường Sức Khỏe, Quận An Tâm, TP. Hạnh Phúc
        </p>
        <p className="mt-1 text-rose-200">
          Hotline: 1900 1234 - Email: cskh@yangsun.vn
        </p>
        <p className="mt-8 text-sm text-rose-300">
          &copy; {new Date().getFullYear()} Yang Sun Baby Care. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
