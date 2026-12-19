import { useState } from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import {
  Users,
  Package,
  ClipboardList,
  Store,
  LogOut,
  Menu,
  X,
  Mail,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { logout } from "@/features/Auth/authSlice";

const links = [
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ClipboardList },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/", label: "Shop", icon: Store },
];

export default function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white urbanist md:flex">
      {/* Mobil üst bar */}
      <header className="flex items-center justify-between bg-[#FB923C] px-4 py-3 text-white md:hidden">
        <Link to="/admin" className="text-lg font-semibold">
          Lujiria Admin
        </Link>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="cursor-pointer"
        >
          <Menu size={24} />
        </button>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 shrink-0 flex-col bg-[#FB923C] p-5 text-white transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="mb-2 cursor-pointer self-end md:hidden"
        >
          <X size={22} />
        </button>

        <Link to="/" className="text-xl font-semibold">
          Lujiria
        </Link>
        <Link to="/admin" className="mt-4 text-lg font-medium">
          Admin Dashboard
        </Link>

        <nav className="mt-8 flex flex-col gap-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/" || to === "/admin"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${
                  isActive ? "bg-orange-600 font-medium" : "hover:bg-orange-500"
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-6 flex cursor-pointer items-center justify-center gap-2 rounded-md bg-black px-3 py-2 text-sm font-medium transition-colors duration-300 ease-in-out hover:bg-orange-600"
        >
          <LogOut size={16} />
          Logout
        </button>
      </aside>

      <main className="min-w-0 flex-1 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
