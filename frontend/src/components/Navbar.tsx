import { Link, NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import type { RootState } from "@/store/store";
import SearchBar from "./SearchBar";
import { useGetProductsQuery } from "@/services/productsApi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { logout } from "@/features/Auth/authSlice";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  useGetProductsQuery();
  const [visible, setVisible] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const count = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <div className="relative flex items-center justify-between -mt-7.5 -mb-11 font-semibold">
      <Link to="/">
        <img
          className="w-44 cursor-pointer"
          src={assets.logo}
          alt={"Lujiria logo"}
        />
      </Link>

      {searchOpen ? (
        <SearchBar onClose={() => setSearchOpen(false)} />
      ) : (
        <ul className="hidden sm:flex gap-10 text-base text-black text-[18px] urbanist ">
          <NavLink to="/" className="flex flex-col items-center gap-1 ">
            <p>HOME</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink
            to="/collection"
            className="flex flex-col items-center gap-1"
          >
            <p>COLLECTION</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink to="/about" className="flex flex-col items-center gap-1">
            <p>ABOUT</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>

          <NavLink to="/contact" className="flex flex-col items-center gap-1 ">
            <p>CONTACT</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
        </ul>
      )}

      {/* Sağ İkonlar */}
      <div className="flex items-center px-4  gap-6 cursor-pointer">
        {searchOpen ? (
          <X
            onClick={() => setSearchOpen(false)}
            className="w-6 h-6 text-orange-500 cursor-pointer"
          />
        ) : (
          <Search
            onClick={() => setSearchOpen(true)}
            className="w-6 h-6 text-black cursor-pointer"
          />
        )}

        {/* User Dropdown Menyu */}
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
              <User className="w-6 h-6 text-black cursor-pointer" />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48 urbanist">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="truncate text-sm">
                  {user.name}
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                className="text-base"
                onClick={() => navigate("/orders")}
              >
                Orders
              </DropdownMenuItem>

              {user.role === "admin" && (
                <DropdownMenuItem
                  className="text-base"
                  onClick={() => navigate("/admin")}
                >
                  Admin
                </DropdownMenuItem>
              )}

              <DropdownMenuItem className="text-base" onClick={handleLogout}>
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <User
            className="w-6 h-6 text-black cursor-pointer"
            onClick={() => navigate("/login")}
          />
        )}

        {/* Səbət */}
        <Link to="/cart" className="relative inline-flex">
          <ShoppingBag className="w-6 h-6 text-black cursor-pointer" />

          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs text-white">
              {count}
            </span>
          )}
        </Link>

        <Menu
          onClick={() => setVisible(true)}
          className="w-5 cursor-pointer sm:hidden"
        />
      </div>

      {/* Burger menu */}
      <div
        className={`fixed inset-0 z-500 overflow-hidden bg-white transition-all ${visible ? `w-full ` : `w-0`}`}
      >
        <div className="flex flex-col text-black ">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <X className=" h-4  rotate-180" />
          </div>

          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 "
            to="/"
          >
            HOME
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 "
            to="/collection"
          >
            COLLECTION
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 "
            to="/about"
          >
            ABOUT
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 "
            to="/contact"
          >
            CONTACT
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
