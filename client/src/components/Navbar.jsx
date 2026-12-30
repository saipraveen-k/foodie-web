import { Link, NavLink } from "react-router-dom";
import { useState, useContext } from "react";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const [open, setOpen] = useState(false);

  const { cartItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const linkClass = ({ isActive }) =>
    `border-b-2 py-1 transition hover:text-gold ${isActive ? "border-gold" : "border-transparent"}`;

  const links = (
    <>
      <NavLink to="/" end className={linkClass}>Home</NavLink>
      <NavLink to="/menu" className={linkClass}>Menu</NavLink>
      <NavLink to="/group" className={linkClass}>Group order</NavLink>
      {user?.role === "admin" && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
    </>
  );

  return (
    <nav className="bg-midnight text-cream px-6 md:px-10 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-heading tracking-wide">
          <span className="text-gold">Foodie</span>Web
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex gap-10 text-lg items-center">{links}</div>

        {/* Right Icons */}
        <div className="flex items-center gap-6">

          {/* Cart */}
          <NavLink
            to="/cart"
            aria-label={`Cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
            className="relative text-xl hover:text-gold transition"
          >
            <FaShoppingCart />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-gold text-midnight text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </NavLink>

          {/* Profile */}
          <div className="relative">

            <button
              onClick={() => setOpen(!open)}
              aria-label="Account"
              aria-expanded={open}
              className="text-xl hover:text-gold transition"
            >
              <FaUserCircle />
            </button>

            {open && (
              <div onClick={() => setOpen(false)} className="absolute right-0 z-20 mt-3 w-52 bg-white text-midnight rounded-xl shadow-xl p-5 space-y-3">

                {user ? (
                  <>
                    <p className="break-words font-semibold">{user.email}</p>

                    <hr />
                    <NavLink to="/orders" className="block w-full text-left hover:underline">
                      My orders
                    </NavLink>
                    <NavLink to="/complaint" className="block w-full text-left hover:underline">
                      Complaints
                    </NavLink>

                    <button
                      onClick={logout}
                      className="block w-full text-left hover:text-red-500"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <NavLink
                    to="/login"
                    className="block w-full text-left hover:underline"
                  >
                    Login
                  </NavLink>
                )}

              </div>
            )}

          </div>

        </div>

      </div>

      {/* The same links under the logo on phones */}
      <div className="mt-3 flex gap-6 md:hidden">{links}</div>
    </nav>
  );
}

export default Navbar;
