import { Link, NavLink, useLocation } from "react-router-dom";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { pathname } = useLocation();

  return (
    <header className="w-full bg-[#F5F5F5] shadow-sm">
      {/* Announcement bar */}
      <div className="bg-[#101B2D] px-4 py-2 text-center text-sm text-white">
        Free shipping on orders over $50!
      </div>

      {/* Main header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-black/80"
        >
          <h5 className="text-2xl font-bold text-stone-500 md:text-4xl">
            Cartly
          </h5>
          <span className="hidden text-sm text-stone-500 sm:inline">
            Your Online Store
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink
            to="/"
            className={`relative pb-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#E5A94B] after:transition-all after:duration-300 ${
              pathname === "/"
                ? "text-black after:w-full"
                : "text-stone-500 after:w-0 hover:text-black hover:after:w-full"
            }`}
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={`relative pb-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#E5A94B] after:transition-all after:duration-300 ${
              pathname.startsWith("/products")
                ? "text-black after:w-full"
                : "text-stone-500 after:w-0 hover:text-black hover:after:w-full"
            }`}
          >
            Products
          </NavLink>

          <NavLink
            to="/wishlist"
            className={`relative pb-1 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#E5A94B] after:transition-all after:duration-300 ${
              pathname === "/wishlist"
                ? "text-black after:w-full"
                : "text-stone-500 after:w-0 hover:text-black hover:after:w-full"
            }`}
          >
            Wishlist
          </NavLink>
        </nav>

        {/* Header actions */}
        <div className="mr-2 flex items-center gap-5">
          <Link to="/cart" className="relative">
            <ShoppingCart size={22} />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#E5A94B] text-[10px] font-bold text-white">
              0
            </span>
          </Link>

          <button
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-label="Toggle search"
            className="cursor-pointer text-stone-600 transition-all duration-300 hover:scale-110 hover:text-[#E5A94B]"
          >
            <Search size={22} />
          </button>

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="text-stone-600 md:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Responsive search */}
      <div
        className={`mx-auto overflow-hidden px-4 transition-all duration-300 ease-in-out md:max-w-7xl ${
          isSearchOpen ? "max-h-20 pb-4 opacity-100" : "max-h-0 pb-0 opacity-0"
        }`}
      >
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition-colors focus:border-[#E5A94B] md:ml-auto md:block md:w-48"
        />
      </div>

      {/* Mobile navigation */}
      <nav
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-end gap-4 border-t border-gray-200 px-5 py-4">
          <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/products" onClick={() => setIsMenuOpen(false)}>
            Products
          </NavLink>

          <NavLink to="/wishlist" onClick={() => setIsMenuOpen(false)}>
            Wishlist
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Header;
