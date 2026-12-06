import { useState } from "react";
import { toast } from "sonner";
import {
  useGetAllOrdersQuery,
  useUpdateOrderStatusMutation,
  type Order,
} from "@/services/ordersApi";
import { QuarterRing } from "@/components/quarter-ring";

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
};

type Filter = "all" | Order["status"];

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
];

const AdminOrders = () => {
  const {
    data: orders,
    isLoading,
    isError,
  } = useGetAllOrdersQuery(undefined, { refetchOnMountOrArgChange: true });
  const [updateOrderStatus, { isLoading: isUpdating }] =
    useUpdateOrderStatusMutation();
  const [filter, setFilter] = useState<Filter>("all");

  const handleStatusChange = async (id: string, status: Order["status"]) => {
    try {
      await updateOrderStatus({ id, status }).unwrap();
      toast.success("Status updated");
    } catch (err) {
      const message =
        (err as { data?: { message?: string } }).data?.message ??
        "Something went wrong";
      toast.error(message);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center mt-15 gap-3">
        <QuarterRing className="size-13" />
        <p>Loading...</p>
      </div>
    );
  }
  
  if (isError)
    return (
      <p className="py-20 text-center text-red-500">Could not load orders.</p>
    );

  const countFor = (value: Filter) =>
    value === "all"
      ? (orders?.length ?? 0)
      : (orders?.filter((o) => o.status === value).length ?? 0);

  const filteredOrders = orders?.filter(
    (o) => filter === "all" || o.status === filter,
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Orders</h1>

      <div className="mt-6 mb-6 flex flex-wrap gap-2">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              filter === value
                ? "border-orange-500 bg-orange-500 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:bg-orange-50"
            }`}
          >
            {label} ({countFor(value)})
          </button>
        ))}
      </div>

      {filteredOrders?.length === 0 && (
        <p className="py-10 text-center text-slate-500">
          No orders in this category.
        </p>
      )}

      <div className="space-y-4">
        {filteredOrders?.map((order) => (
          <div
            key={order.id}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs text-slate-500">Order ID</p>
                <p className="text-sm font-medium break-all">{order.id}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                    statusStyles[order.status] ?? ""
                  }`}
                >
                  {order.status}
                </span>

                <select
                  value={order.status}
                  disabled={isUpdating}
                  onChange={(e) =>
                    handleStatusChange(
                      order.id,
                      e.target.value as Order["status"],
                    )
                  }
                  className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="pending">Pending</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>

            <div className="mb-3 text-sm">
              <p className="font-medium">{order.customer.fullName}</p>
              <p className="text-slate-600">{order.customer.phone}</p>
              <p className="text-slate-600">
                {order.customer.city && `${order.customer.city}, `}
                {order.customer.address}
              </p>
              {order.customer.note && (
                <p className="mt-1 text-slate-500">
                  Note: {order.customer.note}
                </p>
              )}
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

export default AdminOrders;
