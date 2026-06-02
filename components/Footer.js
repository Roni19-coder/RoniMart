import Link from "next/link";
import { FaFacebookF, FaInstagram, FaXTwitter, } from "react-icons/fa6";
export default function Footer() {
  return (
    <footer className="bg-[#111111] text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-4">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-indigo-500">
              RoniMart
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              Discover quality products at the best prices.
              Shop smarter with RoniMart.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Shop
            </h3>

            <div className="flex flex-col gap-2">
              <Link href="/products" className="hover:text-indigo-500 transition-colors">Products</Link>
              <Link href="/categories" className="hover:text-indigo-500 transition-colors">Categories</Link>
              <Link href="/wishlist" className="hover:text-indigo-500 transition-colors">Wishlist</Link>
              <Link href="/cart" className="hover:text-indigo-500 transition-colors">Cart</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Support
            </h3>

            <div className="flex flex-col gap-2">
              <Link href="/contact" className="hover:text-indigo-500 transition-colors">Contact Us</Link>
              <Link href="/faq" className="hover:text-indigo-500 transition-colors">FAQ</Link>
              <Link href="/shipping" className="hover:text-indigo-500 transition-colors">Shipping</Link>
              <Link href="/returns" className="hover:text-indigo-500 transition-colors">Returns</Link>
            </div>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Follow Us
            </h3>
            <div className="flex gap-5 text-xl">
              <a href="https://www.facebook.com/profile.php?id=61590405905059" target="_blank" rel="noreferrer">
                <FaFacebookF className="hover:text-blue-500 transition" />
              </a>

              <a href="https://www.instagram.com/ronimart26/" target="_blank" rel="noreferrer">
                <FaInstagram className="hover:text-pink-500 transition" />
              </a>

              <a href="https://x.com/RoniMart26" target="_blank" rel="noreferrer">
                <FaXTwitter className="hover:text-gray-400 transition" />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} RoniMart. All rights reserved.
        </div>

      </div>
    </footer>
  );
}