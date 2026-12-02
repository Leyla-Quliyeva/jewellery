import { useState } from "react";
import { useGetProductsByIdQuery } from "@/services/productsApi";
import { useNavigate, useParams } from "react-router-dom";
import { ShoppingBag, ChevronDown, ChevronUp } from "lucide-react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { addToCart } from "@/features/Cart/cartSlice";
import { QuarterRing } from "@/components/quarter-ring";
import { assets } from "@/assets/assets";
import NewArrivals from "@/components/NewArrivals";
import Footer from "@/components/Footer";

const ProductDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading, isError } = useGetProductsByIdQuery(id!);

  const navigate = useNavigate();

  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center mt-10 gap-3">
        <QuarterRing className="size-13" />
        <p>Loading...</p>
      </div>
    );
  if (isError || !product) return <p>Product not found!</p>;

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      }),
    );
    toast.success(
      `${product.name} (${quantity} ${quantity === 1 ? "item" : "items"}) added to cart`,
    );
    setQuantity(1);
  };

  const handleBuyNow = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      }),
    );
    navigate("/place-order");
  };

  return (
    <div className="mt-10 md:mt-15">
      {/* ===== Product info ===== */}
      <div className="flex flex-col gap-7 px-5 md:px-10 lg:flex-row lg:gap-10">
        {/* left */}
        <div className="lg:w-1/2">
          <img
            className="aspect-square w-full object-cover md:aspect-4/3"
            src={product.image}
            alt={product.name}
          />
        </div>

        {/* right */}
        <div className="urbanist tracking-wide lg:w-1/2 ">
          <div className="max-w-lg">
            <h2 className="text-xl font-semibold sm:text-2xl">
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-orange-500 sm:text-xl">
              ${product.price}.00 USD
            </p>

            <hr className="mt-6 border-t-2 border-gray-300 md:mt-10" />

            <p className="mt-5 text-sm font-medium leading-7 text-gray-600 sm:text-base md:mt-7 md:text-justify">
              Since ancient times, jewelry has been more than just an accessory.{" "}
              It has been a reflection of personality, elegance, and
              individuality. From the earliest handmade ornaments to today's
              refined designs, jewelry has always held a special place in human
              expression.
            </p>

            {/* Quantity + Add to cart */}
            <div className="mt-8 flex items-stretch gap-3 sm:gap-4 md:mt-12">
              <div className="flex h-14 w-28 items-center border border-gray-300 sm:w-32">
                <span className="flex flex-1 items-center justify-center text-lg font-medium">
                  {quantity}
                </span>
                <div className="flex h-full w-10 flex-col border-l border-gray-300">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex flex-1 cursor-pointer items-center justify-center hover:text-orange-500"
                    aria-label="Artır"
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex flex-1 cursor-pointer items-center justify-center hover:text-orange-500"
                    aria-label="Azalt"
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex h-14 flex-1 cursor-pointer items-center justify-center gap-2 bg-orange-500 px-4 text-base font-semibold tracking-wider text-white transition sm:px-8 sm:text-lg"
              >
                <ShoppingBag size={19} />
                Add to cart
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-5 h-14 w-full cursor-pointer bg-black font-semibold tracking-widest text-white transition-colors duration-300 ease-in hover:bg-orange-500 md:mt-10"
            >
              BUY IT NOW
            </button>
          </div>
        </div>
      </div>

      {/* ===== Description ===== */}
      <div className="mt-20 md:mt-30">
        <h2 className="urbanist text-center text-xl font-semibold tracking-wider sm:text-2xl">
          DESCRIPTION
        </h2>
        <hr className="mx-auto mt-2 w-26 border-t-2 border-orange-500" />

        {/* top */}
        <div className="mt-10 flex flex-col items-center gap-6 px-5 md:px-10 lg:flex-row lg:gap-10">
          <img
            className="aspect-3/2 w-full object-cover lg:w-1/2"
            src={assets.description_1}
            alt="description image"
          />
          <div className="urbanist lg:w-1/2">
            <h2 className="text-xl font-semibold sm:text-2xl">
              The History Of Jewelry: A Timeless Expression Of Beauty
            </h2>
            <p className="mt-4 max-w-lg text-sm font-medium leading-7 text-gray-500 sm:text-base sm:leading-8 md:text-justify">
              Jewelry has been part of human history for thousands of years,
              dating back nearly 40,000 years. What began as simple ornaments
              made from animal bones, shells, and natural materials gradually
              evolved into beautiful expressions of art, culture, and personal
              style.
            </p>
          </div>
        </div>

        {/* bottom */}
        <div className="mt-10 flex flex-col items-center gap-6 px-5 md:px-10 lg:flex-row lg:gap-10">
          <div className="urbanist lg:w-1/2">
            <h2 className="text-xl font-semibold sm:text-2xl">
              FROM EVERYDAY ELEGANCE TO TIMELESS LUXURY
            </h2>
            <p className="mt-4 max-w-lg text-sm font-medium leading-7 text-gray-500 sm:text-base sm:leading-8 md:text-justify">
              At Lujiria, we believe jewelry is more than just an accessory — it
              is an expression of individuality, elegance, and personal style.
              Every piece is carefully selected to bring a touch of
              sophistication to your everyday moments and special occasions.
              Inspired by timeless beauty and modern trends, our collection
              combines delicate designs, refined details, and effortless
              elegance.
            </p>
          </div>
          <img
            className="aspect-3/2 w-full object-cover lg:w-1/2"
            src={assets.description_2}
            alt="description image"
          />
        </div>
      </div>

      {/* ===== Related products ===== */}
      <div className="mt-20 md:mt-30">
        <h2 className="urbanist text-center text-xl font-semibold tracking-wider sm:text-2xl">
          RELATED PRODUCTS
        </h2>
        <hr className="mx-auto mt-2 w-26 border-t-2 border-orange-500" />

        <div className="mt-10 md:mt-15">
          <NewArrivals currentId={product.id} showTitle={false} random />
        </div>
      </div>

      <hr className="mt-20 w-full border-gray-300 md:mt-35" />

      <Footer />
    </div>
  );
};

export default ProductDetails;
