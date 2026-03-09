
import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { cartContext } from "../Context/ContextCart";

const Navbar = () => {
  const { cart, search, setSearch } = useContext(cartContext);
  const [open, setOpen] = useState(false);

  const totalItems = (cart || []).reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide text-yellow-400"
        >
          ShopEase
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium items-center">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `cursor-pointer px-3 py-2 transition ${
                  isActive
                    ? "bg-yellow-400 text-black rounded-2xl"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `cursor-pointer px-3 py-2 transition ${
                  isActive
                    ? "bg-yellow-400 text-black rounded-2xl"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `cursor-pointer px-3 py-2 transition ${
                  isActive
                    ? "bg-yellow-400 text-black rounded-2xl"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Cart ({totalItems})
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/account"
              className={({ isActive }) =>
                `cursor-pointer px-3 py-2 transition ${
                  isActive
                    ? "bg-yellow-400 text-black rounded-2xl"
                    : "hover:text-yellow-400"
                }`
              }
            >
              Account
            </NavLink>
          </li>
          <li>
            <NavLink to="/orders" className={({ isActive }) =>
                `cursor-pointer px-3 py-2 transition ${
                  isActive
                    ? "bg-yellow-400 text-black rounded-2xl"
                    : "hover:text-yellow-400"
                }`
              }>
              Orders
            </NavLink>
          </li>

          {/* Desktop Search */}
          <li>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-1 rounded text-black outline-none bg-white"
            />
          </li>
        </ul>

        {/* Mobile Menu Button  */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl cursor-pointer"
        >
          ☰
        </button>
      </div>

      <div className="flex items-center">

  <button onClick={() => setOpen(!open)} className="md:hidden text-2xl ml-2">
    ☰
  </button>
</div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700">
          <ul className="flex flex-col text-sm font-medium">
            {["/", "/shop", "/cart", "/account"].map((path, i) => (
              <li key={i}>
                <NavLink
                  to={path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block px-6 py-3 transition ${
                      isActive
                        ? "bg-yellow-400 text-black"
                        : "text-white hover:bg-slate-800"
                    }`
                  }
                >
                  {path === "/" && "Home"}
                  {path === "/shop" && "Shop"}
                  {path === "/cart" && `Cart (${totalItems})`}
                  {path === "/account" && "Account"}
                </NavLink>
              </li>
            ))}

            {/* Mobile Search */}
            <li className="px-6 py-3">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-1 rounded text-black outline-none bg-white"
              />
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
