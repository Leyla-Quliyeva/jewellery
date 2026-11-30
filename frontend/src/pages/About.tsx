import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";

const About = () => {
  return (
    <div className="mt-13 md:mt-15 mb-8 md:mb-12">
      <div className="relative urbanist text-white">
        <img
          className="w-full h-48 sm:h-64 md:h-80 object-cover"
          src={assets.about}
          alt="about"
        />

        <div className="absolute inset-0 bg-black/50" />

        <h1 className="absolute inset-0 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wider">
          About Us
        </h1>
      </div>

      {/* Section 1 */}
      <div className="mt-12 sm:mt-16 md:mt-24 lg:mt-30 flex flex-col md:flex-row md:justify-between md:items-center gap-8 md:gap-10 lg:gap-16 px-5 sm:px-10 lg:px-20">
        {/* left */}
        <div className="md:w-1/2">
          <h2 className="text-xl font-medium sm:text-2xl tracking-wide">
            THE ART OF TIMELESS ELEGANCE
          </h2>

          <div className="flex items-center mt-4 sm:mt-5 gap-3 sm:gap-5 urbanist tracking-widest font-medium">
            <hr className="w-10 sm:w-14 shrink-0 border-t-2 border-orange-400" />
            <p className="text-xs sm:text-[13px] text-gray-600">
              THE BEAUTY OF EVERY DETAIL
            </p>
          </div>

          <p className="mt-6 sm:mt-9 w-full max-w-lg text-sm font-medium leading-7 text-gray-500 sm:text-base sm:leading-8 md:text-justify">
            At Lujiria, we believe that jewelry is more than an accessory — it
            is an expression of individuality, beauty, and timeless elegance.
            Each piece is thoughtfully selected to bring a touch of
            sophistication to your everyday moments. Inspired by modern
            simplicity and classic beauty, our collection celebrates the details
            that make every moment special. From delicate necklaces to elegant
            rings, every design tells a story of style and grace.
          </p>
        </div>

        {/* right */}
        <div className="w-full md:w-1/2 overflow-hidden group rounded-tl-[3rem] rounded-br-[3rem] md:rounded-tl-[6rem] md:rounded-br-[6rem]">
          <img
            className="w-full h-72 sm:h-80 md:h-112 object-cover scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
            src={assets.about_1}
            alt="about-1"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="mt-12 sm:mt-16 md:mt-24 lg:mt-30 flex flex-col md:flex-row md:justify-between md:items-center gap-8 md:gap-10 lg:gap-16 px-5 sm:px-10 lg:px-20">
        {/* left */}
        <div className="w-full md:w-1/2 overflow-hidden group rounded-tl-[3rem] rounded-br-[3rem] md:rounded-tl-[6rem] md:rounded-br-[6rem]">
          <img
            className="w-full h-72 sm:h-80 md:h-112 object-cover scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
            src={assets.about_2}
            alt="about-2"
          />
        </div>

        {/* right */}
        <div className="md:w-1/2">
          <h2 className="text-xl font-medium sm:text-2xl tracking-wide">
            OUR PHILOSOPHY
          </h2>

          <div className="flex items-center mt-4 sm:mt-5 gap-3 sm:gap-5 urbanist tracking-widest font-medium">
            <hr className="w-10 sm:w-14 shrink-0 border-t-2 border-orange-400" />
            <p className="text-xs sm:text-[13px] text-gray-600">
              THE BEAUTY OF EVERY DETAIL
            </p>
          </div>

          <p className="mt-6 sm:mt-9 w-full max-w-lg text-sm font-medium leading-7 text-gray-500 sm:text-base sm:leading-8 md:text-justify">
            At Lujiria, we believe that jewelry is more than an accessory — it
            is an expression of individuality, beauty, and timeless elegance.
            Each piece is thoughtfully selected to bring a touch of
            sophistication to your everyday moments. Inspired by modern
            simplicity and classic beauty, our collection celebrates the details
            that make every moment special. From delicate necklaces to elegant
            rings, every design tells a story of style and grace.
          </p>
        </div>
      </div>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default About;