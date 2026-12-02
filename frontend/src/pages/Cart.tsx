import { useDispatch, useSelector } from "react-redux";
import { useGetProductsQuery } from "../services/productsApi";
import type { RootState } from "@/store/store";
import { QuarterRing } from "@/components/quarter-ring";
import { Link } from "react-router-dom";
import { Trash2, ChevronUp, ChevronDown, ShoppingBag } from "lucide-react";
import {
  removeFromCart,
  changeQuantity,
  clearCart,
  applyDiscount,
} from "@/features/Cart/cartSlice";
import Footer from "@/components/Footer";
import { useState } from "react";
import { toast } from "sonner";

const DISCOUNT_CODE = "LUJIRIA10";
const DISCOUNT_PERCENT = 10;

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart.items);
  const discount = useSelector((state: RootState) => state.cart.discount);
  const [code, setCode] = useState("");
  const { data: products = [], isLoading, isError } = useGetProductsQuery();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center mt-10 gap-3">
        <QuarterRing className="size-13" />
        <p>Loading...</p>
      </div>
    );
  }
  if (isError) return <p>Xəta baş verdi</p>;

  const cartProducts = cart
    .map((c) => {
      const product = products.find((p) => p.id === c.id);
      return product ? { ...product, quantity: c.quantity } : null;
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  const subtotal = cartProducts.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0,
  );

  const discountAmount = (subtotal * discount) / 100;
  const shipping = subtotal === 0 || subtotal >= 200 ? 0 : 15;
  const total = subtotal - discountAmount + shipping;

  const handleApplyCode = () => {
    if (code.trim().toUpperCase() !== DISCOUNT_CODE) {
      toast.error("Invalid discount code");
      return;
    }
    dispatch(applyDiscount(DISCOUNT_PERCENT));
    toast.success("10% discount applied!");
    setCode("");
  };

  // Empty Cart
  if (cartProducts.length === 0) {
    return (
      <section className="min-h-[65vh]  flex flex-col items-center justify-center px-5 text-center">
        <ShoppingBag size={45} strokeWidth={1} className="text-gray-600 mb-6" />

        <h1 className="text-2xl md:text-3xl font-light tracking-wide text-gray-900">
          Your Shopping Bag is Empty
        </h1>

        <p className="text-sm text-gray-500 mt-4 max-w-md">
          Looks like you haven't added anything to your bag yet. Discover our
          collection and find something you love.
        </p>

        <Link
          to="/collection"
          className="mt-8 bg-[#1f1a1d] text-white px-12 py-4 text-sm font-semibold tracking-[0.15em] hover:bg-orange-400 transition-colors duration-300 ease-in-out"
        >
          CONTINUE SHOPPING
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 py-10 md:py-16">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide mb-8 md:mb-10">
          Your Shopping Bag
        </h1>

        {/* Table */}
        <div className="border border-gray-200">
          <div className="hidden md:grid grid-cols-[2.5fr_1fr_1fr_1fr_60px] border-b border-gray-200 text-xs font-semibold tracking-[0.2em] uppercase">
            <div className="p-5">Product Name</div>
            <div className="p-5 text-center">Price</div>
            <div className="p-5 text-center">Quantity</div>
            <div className="p-5 text-center">Total</div>
            <div className="p-5" />
          </div>

          {/* Rows */}
          {cartProducts.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-wrap items-center justify-between gap-4 p-4 border-b border-gray-200 last:border-b-0 md:grid md:grid-cols-[2.5fr_1fr_1fr_1fr_60px] md:gap-0 md:p-0"
            >
              {/* Product */}
              <div className="flex w-full items-center gap-4 pr-8 md:w-auto md:gap-6 md:p-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 md:w-24 md:h-28 object-cover shrink-0"
                />
                <div>
                  <span className="text-sm">{item.name}</span>
                  {/* Qiymət (yalnız telefonda) */}
                  <p className="md:hidden text-sm text-gray-500 mt-1">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Price  */}
              <div className="hidden md:block p-5 text-center text-sm text-gray-500">
                ${item.price.toFixed(2)}
              </div>

              {/* Quantity */}
              <div className="flex justify-center md:p-5">
                <div className="flex items-stretch border border-gray-300">
                  <span className="w-12 h-11 md:w-15 md:h-14 flex items-center justify-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <div className="w-10 md:w-12 flex flex-col border-l border-gray-300">
                    <button
                      onClick={() =>
                        dispatch(changeQuantity({ id: item.id, delta: 1 }))
                      }
                      className="flex-1 flex items-center justify-center cursor-pointer hover:text-orange-500 transition"
                      aria-label="Increase quantity"
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button
                      onClick={() =>
                        dispatch(changeQuantity({ id: item.id, delta: -1 }))
                      }
                      className="flex-1 flex items-center justify-center cursor-pointer border-t border-gray-300 hover:text-orange-500 transition"
                      aria-label="Decrease quantity"
                    >
                      <ChevronDown size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Item total */}
              <div className="text-sm font-medium md:font-normal text-gray-700 md:p-5 md:text-center">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              {/* Remove */}
              <div className="absolute top-4 right-4 md:static md:p-5 md:flex md:justify-center">
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="cursor-pointer text-black hover:text-orange-500 transition"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-8">
          <button
            onClick={() => dispatch(clearCart())}
            className="w-full sm:w-auto bg-[#1f1a1d] text-white px-6 sm:px-12 py-4 sm:py-5 text-sm font-semibold tracking-[0.2em] hover:bg-orange-400 cursor-pointer transition-colors duration-300 ease-in-out"
          >
            CLEAR CART
          </button>

          <Link
            to="/collection"
            className="w-full sm:w-auto text-center bg-orange-400 text-white px-6 sm:px-12 py-4 sm:py-5 text-sm font-semibold tracking-[0.2em] hover:bg-[#1f1a1d] transition-colors duration-300 ease-in-out"
          >
            CONTINUE SHOPPING
          </Link>
        </div>

        {/* Cart Totals */}
        <div className="mt-10 md:mt-12 border border-gray-200 p-5 sm:p-8 md:max-w-md md:ml-auto">
          {" "}
          <h2 className="text-sm font-semibold tracking-[0.2em] uppercase mb-6">
            Cart Totals
          </h2>
          
          {/* Discount code */}
          <div className="mb-6 flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Discount code"
              className="min-w-0 flex-1 border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500"
            />
            <button
              type="button"
              onClick={handleApplyCode}
              className="cursor-pointer bg-[#1f1a1d] px-5 text-xs font-semibold tracking-[0.15em] text-white transition-colors duration-300 hover:bg-orange-500"
            >
              APPLY
            </button>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount ({discount}%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span className="text-gray-500">Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between font-medium text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <Link
            to="/place-order"
            className="mt-7 block w-full bg-orange-500 text-white text-center py-4 text-sm font-semibold tracking-[0.2em] hover:bg-[#1f1a1d] transition-colors duration-300 ease-in-out"
          >
            PROCEED TO CHECKOUT
          </Link>
        </div>
      </section>

      <div className="-mt-25">
        <hr className=" w-full border-gray-300 md:mt-35" />

        <Footer />
      </div>
    </>
  );
}

export default Cart;
