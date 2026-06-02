"use client";

import Link from "next/link";
import { ShoppingCart, Heart, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  useEffect(() => {
    const handleClick = () => setOpen(false);

    if (open) {
      document.addEventListener(
        "click",
        handleClick
      );
    }

    return () =>
      document.removeEventListener(
        "click",
        handleClick
      );
  }, [open]);
  return (
    <nav className="sticky top-0 z-50 bg-[#1A1A1A] text-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold text-indigo-500"
          >
            RoniMart
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && search.trim()) {
                  router.push(
                    `/products?search=${encodeURIComponent(search)}`
                  );
                }
              }}
              className="
                w-full px-4 py-2 rounded-lg border
                bg-[#2A2A2A]
                text-white
                border-gray-700
                focus:outline-none
                focus:ring-2
                focus:ring-indigo-500
              "
            />
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">

            {pathname === "/" ? (
              <Link
                href="/products"
                className="hidden md:block hover:text-indigo-500 transition-colors"
              >
                Products
              </Link>
            ) : (
              <Link
                href="/"
                className="hidden md:block hover:text-indigo-500 transition-colors"
              >
                Home
              </Link>
            )}

            {pathname.startsWith("/categories") ? (
              <Link
                href="/products"
                className="hidden md:block hover:text-indigo-500 transition-colors"
              >
                Products
              </Link>
            ) : (
              <Link
                href="/categories"
                className="hidden md:block hover:text-indigo-500 transition-colors"
              >
                Categories
              </Link>
            )}

            <Link href="/wishlist">
              <div className="relative">
                <Heart className="w-6 h-6 hover:text-pink-500 transition-colors" />

                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-1 rounded-full">
                  {wishlist.length}
                </span>
              </div>
            </Link>

            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 hover:text-indigo-500 transition-colors" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                {cart.length}
              </span>
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setOpen(!open)}
                  className="flex items-center gap-2 hover:text-indigo-500"
                >
                  <User className="w-6 h-6" />
                  <span>{user.name}</span>
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#1A1A1A] border border-gray-700 rounded-lg shadow-lg overflow-hidden">

                    <Link
                      href="/profile"
                      className="block px-4 py-3 hover:bg-[#2A2A2A]"
                    >
                      Profile
                    </Link>

                    <Link
                      href="/profile/orders"
                      className="block px-4 py-3 hover:bg-[#2A2A2A]"
                    >
                      My Orders
                    </Link>

                    <button
                      onClick={() => {
                        localStorage.removeItem("user");
                        window.location.href = "/";
                      }}
                      className="w-full text-left px-4 py-3 text-red-500 hover:bg-[#2A2A2A]"
                    >
                      Logout
                    </button>

                  </div>
                )}
              </div>
            ) : (
              <Link href="/login">
                <User className="w-6 h-6" />
              </Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}