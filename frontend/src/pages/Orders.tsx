import { Link } from "react-router-dom";
import { useGetMyOrdersQuery } from "@/services/ordersApi";

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
};

const Orders = () => {
  const {
    data: orders,
    isLoading,
    isError,
  } = useGetMyOrdersQuery(undefined, { refetchOnMountOrArgChange: true });

  if (isLoading) {
    return <p className="py-20 text-center">Loading your orders...</p>;
  }

  if (isError) {
    return (
      <p className="py-20 text-center text-red-500">
        Could not load your orders. Please try again.
      </p>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="py-20 text-center urbanist text-xl">
        <p className="mb-10">You have no orders yet.</p>
        <Link
          to="/collection"
          className="mt-15 bg-orange-500 text-white px-12 py-4 text-sm font-semibold tracking-[0.15em] hover:bg-orange-400 transition-colors duration-300"
        >
          START SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-xl border p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                  statusStyles[order.status] ?? ""
                }`}
              >
                {order.status}
              </span>
            </div>

            <ul className="space-y-1 text-sm">
              {order.items.map((item) => (
                <li key={item.productId} className="flex justify-between">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex justify-between border-t pt-3 font-medium">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
