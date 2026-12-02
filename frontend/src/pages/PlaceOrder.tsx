import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import type { RootState } from "@/store/store";
import { clearCart } from "@/features/Cart/cartSlice";
import { useGetProductsQuery } from "../services/productsApi";
import { useCreateOrderMutation } from "../services/ordersApi";
import Footer from "@/components/Footer";

function PlaceOrder() {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart.items);
  const discount = useSelector((state: RootState) => state.cart.discount);
  const { data: products = [] } = useGetProductsQuery();
  const [createOrder, { isLoading }] = useCreateOrderMutation();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    address: "",
    note: "",
  });
  const [error, setError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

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
  const shipping = subtotal >= 200 ? 0 : 15;
  const total = subtotal - discountAmount + shipping;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Please fill in name, phone and address.");
      return;
    }

    try {
      await createOrder({
        items: cartProducts.map((p) => ({
          productId: p.id,
          name: p.name,
          price: p.price,
          quantity: p.quantity,
        })),
        discount,
        total,
        customer: form,
      }).unwrap();

      dispatch(clearCart());
      setOrderPlaced(true);
    } catch {
      setError("Something went wrong. Please try again.");
    }
  };

  // Uğurlu sifariş
  if (orderPlaced) {
    return (
      <section className="min-h-[65vh] flex flex-col items-center justify-center px-5 text-center">
        <CheckCircle
          size={50}
          strokeWidth={1}
          className="text-green-600 mb-6"
        />
        <h1 className="text-2xl md:text-3xl font-light tracking-wide">
          Thank you for your order!
        </h1>
        <p className="text-sm text-gray-500 mt-4">
          We have received your order and will contact you soon.
        </p>
        <Link
          to="/collection"
          className="mt-8 bg-[#1f1a1d] text-white px-12 py-4 text-sm font-semibold tracking-[0.15em] hover:bg-orange-400 transition-colors duration-300"
        >
          CONTINUE SHOPPING
        </Link>
      </section>
    );
  }

  // Səbət boşdursa
  if (cartProducts.length === 0) {
    return (
      <section className="min-h-[65vh] flex flex-col items-center justify-center px-5 text-center">
        <h1 className="text-2xl font-light">Your bag is empty</h1>
        <Link
          to="/collection"
          className="w-full sm:w-auto text-center bg-orange-400 text-white px-6 sm:px-12 py-4 sm:py-5 text-sm font-semibold tracking-[0.2em] hover:bg-[#1f1a1d] transition-colors duration-300 ease-in-out"
        >
          CONTINUE SHOPPING
        </Link>
      </section>
    );
  }

  const inputClass =
    "w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-400 transition-colors";

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 py-10 md:py-16">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide mb-8 md:mb-10">
          Checkout
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid gap-10 lg:grid-cols-[1.5fr_1fr]"
        >
          {/* Form */}
          <div className="space-y-5">
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase">
              Delivery Details
            </h2>

            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Full name *"
              className={inputClass}
            />
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone number *"
              className={inputClass}
            />
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              className={inputClass}
            />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address *"
              className={inputClass}
            />
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Order note (optional)"
              rows={4}
              className={inputClass}
            />
          </div>

          {/* Summary */}
          <div className="border border-gray-200 p-5 sm:p-8 h-fit">
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              {cartProducts.map((p) => (
                <div key={p.id} className="flex items-center gap-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-14 h-16 object-cover"
                  />
                  <div className="flex-1 text-sm">
                    <p>{p.name}</p>
                    <p className="text-gray-500">x {p.quantity}</p>
                  </div>
                  <p className="text-sm">
                    ${(p.price * p.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm border-t border-gray-200 pt-4">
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
                <span>
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between font-medium text-base">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mt-4">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-7 w-full bg-orange-500 text-white py-4 text-sm font-semibold tracking-[0.2em] hover:bg-[#1f1a1d] transition-colors duration-300 disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>
          </div>
        </form>
      </section>

      <hr className="w-full border-gray-300 md:mt-35" />

      <Footer />
    </>
  );
}

export default PlaceOrder;
