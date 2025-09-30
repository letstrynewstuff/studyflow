import Slider from "react-slick";

const TestimonialsData = [
  {
    id: 1,
    name: "Mazi Yakubu",
    text: "A Game-Changer for My Studies! I’ve tried several tutoring platforms, but this one stands out. The tutors are not only knowledgeable but also incredibly patient and adaptable. I loved how easy it was to schedule sessions around my busy life. I went from struggling in math to feeling confident in just a few weeks. Highly recommend!",
    img: "https://picsum.photos/101/101",
    delay: 0.2,
  },
  {
    id: 2,
    name: "Olabisi Smith",
    text: "As a working professional, I needed a tutoring service that could fit into my unpredictable schedule. This site was perfect! The tutors were punctual, professional, and really made complex topics easy to understand. I’m so grateful for their help—I aced my certification exam thanks to them!",
    img: "https://picsum.photos/102/102",
    delay: 0.5,
  },
  {
    id: 3,
    name: "Kristen Okenga",
    text: "This platform is a lifesaver! I love the variety of tutors available and how I can find someone who specializes in exactly what I need help with. The booking process is simple, and the sessions are super interactive. I’ve seen real improvement in my academic performance, and I’ll definitely keep using this service.",
    img: "https://picsum.photos/104/104",
    delay: 0.8,
  },
  {
    id: 5,
    name: "Ariana Suleman",
    text: "Perfect for My Kids! My children needed extra help with their schoolwork, and I’m so glad we found this site. The tutors are friendly and know how to engage kids in learning. My son’s grades have improved dramatically, and my daughter is now ahead of her class in reading. It’s been a fantastic experience for our family!",
    img: "https://picsum.photos/103/103",
    delay: 1.1,
  },
];

const Testimonial = () => {
  const setting = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="py-14 mb-10">
      <div className="container">
        {/* Header Section */}
        <div className="space-y-4 p-6 text-center max-w-[600px] mx-auto mb-6">
          <h1 className="uppercase font-semibold text-blue-600">
            OUR TESTIMONIALS
          </h1>
          <p className="font-semibold text-3xl">
            What Our Students Say About Us
          </p>
        </div>
        {/* Testimonial Cards Section */}
        <div>
          <Slider {...setting}>
            {TestimonialsData.map((item) => {
              return (
                <div key={item.id}>
                  <div className="flex flex-col gap-4 p-8 shadow-lg mx-4 rounded-xl bg-secondary/10">
                    {/* Upper Section */}
                    <div className="flex justify-start items-center gap-5">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-16 h-16 rounded-full"
                      />
                      <div>
                        <p className="text-xl font-bold text-black/80">
                          {item.name}
                        </p>
                      </div>
                    </div>
                    {/* Bottom Section */}
                    <div className="py-6 space-y-4">
                      <p className="text-sm text-gray-500">{item.text}</p>
                      <p>⭐⭐⭐⭐⭐</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
