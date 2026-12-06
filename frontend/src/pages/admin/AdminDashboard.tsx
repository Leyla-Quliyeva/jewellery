import { Link } from "react-router-dom";
import { useGetProductsQuery } from "@/services/productsApi";
import { useGetAllOrdersQuery } from "@/services/ordersApi";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-green-100 text-green-700",
} as const;

const AdminDashboard = () => {
  const { data: products = [] } = useGetProductsQuery();
  const { data: orders = [] } = useGetAllOrdersQuery();

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const recentOrders = [...orders]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="rounded-lg bg-white p-5 shadow-xl">
          <p className="font-semibold">Revenue</p>
          <p className="mt-1 text-2xl">${revenue.toFixed(2)}</p>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-xl">
          <p className="font-semibold">Total Orders</p>
          <p className="mt-1 text-2xl">{orders.length}</p>
          <Link
            to="/admin/orders"
            className="text-sm text-orange-500 hover:underline"
          >
            Manage Orders
          </Link>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-xl">
          <p className="font-semibold">Total Products</p>
          <p className="mt-1 text-2xl">{products.length}</p>
          <Link
            to="/admin/products"
            className="text-sm text-orange-500 hover:underline"
          >
            Manage Products
          </Link>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-semibold">Recent Orders</h2>
      <div className="mt-4 overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left text-sm">
          <thead className="bg-sky-100 text-xs uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Total Price</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr key={o.id} className="border-t">
                <td className="px-4 py-3 font-medium">{o.id}</td>
                <td className="px-4 py-3">{o.customer.fullName}</td>
                <td className="px-4 py-3">${o.total.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[o.status]}`}
                  >
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
            {recentOrders.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  No orders yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
