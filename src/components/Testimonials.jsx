import React, { useState } from "react";

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const allTestimonials = [
  {
    id: 1,
    name: "Trần Thị Mai Anh",
    comment:
      "Sản phẩm tuyệt vời! Bé nhà mình hết khò khè hẳn, đêm ngủ ngon hơn. Rất đáng tiền.",
    rating: 5,
  },
  {
    id: 2,
    name: "Nguyễn Văn Hùng",
    comment:
      "Dễ sử dụng và vệ sinh. Lực hút vừa phải, không làm bé sợ. Mình rất hài lòng.",
    rating: 5,
  },
  {
    id: 3,
    name: "Lê Thảo Vy",
    comment:
      "Giao hàng nhanh, đóng gói cẩn thận. Shop tư vấn nhiệt tình. Sẽ ủng hộ shop lâu dài.",
    rating: 4,
  },
  {
    id: 4,
    name: "Phạm Minh Đức",
    comment:
      "Thiết kế nhỏ gọn, tiện lợi mang theo khi đi ra ngoài. Chất liệu silicon mềm mại, an toàn.",
    rating: 5,
  },
  {
    id: 5,
    name: "Vũ Ngọc Lan",
    comment:
      "Ban đầu còn hơi lo nhưng dùng rồi mới thấy hiệu quả. Cứu tinh của mẹ bỉm sữa.",
    rating: 5,
  },
  {
    id: 6,
    name: "Hoàng Anh Tuấn",
    comment:
      "Giá cả hợp lý so với chất lượng. Mua được đợt giảm giá nên rất hời. Cảm ơn shop.",
    rating: 4,
  },
];

const Testimonials = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleTestimonials = showAll
    ? allTestimonials
    : allTestimonials.slice(0, 3);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Khách Hàng Nói Gì Về Chúng Tôi?
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Niềm vui của khách hàng là thành công lớn nhất của Yang Sun.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-pink-50 p-6 rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl"
            >
              <StarRating rating={testimonial.rating} />
              <p className="mt-4 text-gray-600 italic">
                "{testimonial.comment}"
              </p>
              <p className="mt-4 font-semibold text-pink-700">
                - {testimonial.name}
              </p>
            </div>
          ))}
        </div>
        {!showAll && allTestimonials.length > 3 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="px-6 py-3 border border-transparent text-base font-medium rounded-md text-pink-700 bg-pink-100 hover:bg-pink-200 transition-colors duration-300"
            >
              Xem Thêm Đánh Giá
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
