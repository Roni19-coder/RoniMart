import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "RoniMart",
  description: "Discover quality products at the best prices. Shop smarter with RoniMart.",
  icons: {
    icon: "/c.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
      />

      <body className="text-white min-h-screen flex flex-col">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </WishlistProvider>
        </CartProvider>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          theme="dark"
        />
      </body>
    </html>
  );
}
