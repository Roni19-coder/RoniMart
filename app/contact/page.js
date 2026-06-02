import React from "react";

export default function ContactPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">
          Contact Us
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have questions, feedback, or need support?
          We'd love to hear from you.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="bg-[#1A1A1A] p-8 rounded-xl border border-gray-800">
          <h2 className="text-2xl font-semibold mb-6">
            Get In Touch
          </h2>
          <div className="space-y-4 text-gray-300">
            <p>
              <span className="font-semibold text-white">Email:</span>
              {" "}
              support@ronimart.com
            </p>
            <p>
              <span className="font-semibold text-white">Phone:</span>
              {" "}
              +91 98765 43210
            </p>
            <p>
              <span className="font-semibold text-white">Address:</span>
              {" "}
              Durgapur, West Bengal, India
            </p>
          </div>
        </div>
        {/* Contact Form */}
        <div className="bg-[#1A1A1A] p-8 rounded-xl border border-gray-800">
          <h2 className="text-2xl font-semibold mb-6">
            Send a Message
          </h2>
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg font-semibold transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}