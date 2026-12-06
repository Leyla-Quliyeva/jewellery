import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useGetMyOrdersQuery } from "@/services/ordersApi";
import { useGetProductsQuery } from "@/services/productsApi";
import { logout } from "@/features/Auth/authSlice";
import type { RootState } from "@/store/store";
import { ShoppingBag } from "lucide-react";
import { QuarterRing } from "@/components/quarter-ring";

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
};

const Orders = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    data: orders,
    isLoading,
    isError,
  } = useGetMyOrdersQuery(undefined, { refetchOnMountOrArgChange: true });

  const { data: products } = useGetProductsQuery();

  const imageById = new Map(products?.map((p) => [p.id, p.image]) ?? []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center mt-15 gap-3">
        <QuarterRing className="size-13" />
        <p>Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <p className="py-20 text-center text-red-500">
        Could not load your orders. Please try again.
      </p>
    );
  }

  return (
    <div className="urbanist mx-auto mt-5 max-w-7xl px-4 py-4 sm:py-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {" "}
        {/* Profil kartı */}
        <aside className="mt-5 w-full shrink-0 rounded-lg border border-slate-200 bg-white p-5 shadow-md lg:w-64">
          {" "}
          <h2 className="wrap-break-word text-xl font-bold text-slate-900">
            {user?.name}
          </h2>
          <p className="mt-1 break-all text-sm text-slate-600">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="mt-5 w-full cursor-pointer rounded-md bg-black py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-orange-600"
          >
            Logout
          </button>
        </aside>
        
        {/* Sifarişlər */}
        <section className="min-w-0 flex-1">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-400 text-white">
              <ShoppingBag size={21} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">My Orders</h1>
          </div>
          {!orders || orders.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white px-4 py-14 text-center shadow-md">
              <p className="mb-8 text-lg">You have no orders yet.</p>

              <Link
                to="/collection"
                className="inline-block bg-orange-500 px-8 py-4 text-sm font-semibold tracking-[0.15em] text-white transition-colors duration-300 hover:bg-orange-400 sm:px-12"
              >
                START SHOPPING
              </Link>
            </div>
          ) : (
            <>
              {/* Mobil görünüş */}
              <div className="space-y-4 lg:hidden">
                {" "}
                {orders.map((order) => {
                  const image = imageById.get(order.items[0]?.productId);

                  const itemCount = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0,
                  );

                  return (
                    <div
                      key={order.id}
                      className="rounded-lg border border-slate-200 bg-white p-4 shadow-md"
                    >
                      <div className="flex items-center gap-4">
                        {image ? (
                          <img
                            src={image}
                            alt={order.items[0]?.name}
                            className="h-16 w-16 shrink-0 rounded object-cover"
                          />
                        ) : (
                          <div className="h-16 w-16 shrink-0 rounded bg-slate-100" />
                        )}

                        <div className="min-w-0">
                          <p className="break-all text-sm font-semibold uppercase text-slate-900">
                            #{order.id.slice(0, 8)}
                          </p>

                          <p className="mt-1 text-sm text-slate-600">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>

                        <span
                          className={`ml-auto shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                            statusStyles[order.status] ?? ""
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
                        <div className="flex justify-between gap-3">
                          <span className="text-slate-500">Items</span>
                          <span>{itemCount}</span>
                        </div>

                        <div className="flex justify-between gap-3">
                          <span className="text-slate-500">Price</span>
                          <span className="font-semibold">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>

                        <div className="flex justify-between gap-3">
                          <span className="text-slate-500">
                            Shipping address
                          </span>
                          <span className="max-w-[65%] wrap-break-word text-right text-slate-600">
                            {order.customer.city && `${order.customer.city}, `}
                            {order.customer.address}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop və tablet görünüş */}
              <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-md md:block">
                <table className="w-full  text-left text-sm">
                  <thead className="bg-orange-50 text-xs uppercase text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Image</th>
                      <th className="px-4 py-3">Order ID</th>
                      <th className="px-4 py-3">Created</th>
                      <th className="hidden px-4 py-3 xl:table-cell">
                        Shipping address
                      </th>

                      <th className="px-4 py-3">Items</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order) => {
                      const image = imageById.get(order.items[0]?.productId);

                      const itemCount = order.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0,
                      );

                      return (
                        <tr
                          key={order.id}
                          className="border-t border-slate-200"
                        >
                          <td className="px-4 py-3">
                            {image ? (
                              <img
                                src={image}
                                alt={order.items[0]?.name}
                                className="h-12 w-12 rounded object-cover"
                              />
                            ) : (
                              <div className="h-12 w-12 rounded bg-slate-100" />
                            )}
                          </td>

                          <td className="px-4 py-3 font-medium uppercase">
                            #{order.id.slice(0, 8)}
                          </td>

                          <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>

                          <td className="hidden px-4 py-3 text-slate-600 xl:table-cell">
                            {" "}
                            <div className="max-w-45 wrap-break-word">
                              {order.customer.city &&
                                `${order.customer.city}, `}
                              {order.customer.address}
                            </div>
                          </td>

                          <td className="px-4 py-3">{itemCount}</td>

                          <td className="whitespace-nowrap px-4 py-3">
                            ${order.total.toFixed(2)}
                          </td>

                          <td className="px-4 py-3">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                                statusStyles[order.status] ?? ""
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default Orders;
