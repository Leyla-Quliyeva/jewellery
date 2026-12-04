import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Admin Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/admin/products"
          className="rounded-xl border p-6 shadow-sm hover:bg-gray-50"
        >
          <h2 className="text-lg font-medium">Products</h2>
          <p className="text-sm text-gray-500">View and manage products</p>
        </Link>

        <Link
          to="/admin/orders"
          className="rounded-xl border p-6 shadow-sm hover:bg-gray-50"
        >
          <h2 className="text-lg font-medium">Orders</h2>
          <p className="text-sm text-gray-500">View orders and update status</p>
        </Link>

        <Link
          to="/admin/users"
          className="rounded-xl border p-6 shadow-sm hover:bg-gray-50"
        >
          <h2 className="text-lg font-medium">Users</h2>
          <p className="text-sm text-gray-500">View registered users</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
