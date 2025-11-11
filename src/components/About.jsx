import React from "react";

const About = () => {
  return (
    <section className="bg-pink-100 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Về Yang Sun - Đồng Hành Cùng Mẹ
            </h2>
            <p className="mt-3 max-w-3xl text-lg text-gray-600">
              Yang Sun Baby Care ra đời với sứ mệnh mang đến những sản phẩm chăm
              sóc sức khỏe tốt nhất cho trẻ em. Chúng tôi cam kết mỗi sản phẩm
              đều được nghiên cứu kỹ lưỡng, sản xuất trên dây chuyền hiện đại và
              kiểm định chất lượng nghiêm ngặt trước khi đến tay người tiêu
              dùng.
            </p>
            <p className="mt-4 max-w-3xl text-lg text-gray-600">
              Sự tin tưởng của các bậc cha mẹ là động lực lớn nhất để chúng tôi
              không ngừng nỗ lực và phát triển.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <img
              className="rounded-lg shadow-lg"
              src="https://picsum.photos/id/1062/400/500"
              alt="Happy mother with her baby"
            />
            <img
              className="rounded-lg shadow-lg"
              src="https://picsum.photos/id/342/400/500"
              alt="Close-up of a baby's hand"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
