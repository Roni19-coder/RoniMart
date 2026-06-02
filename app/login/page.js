"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message);
        return;
      }

      toast.success("Login successful");
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      setForm({
        email: "",
        password: "",
      });

      setTimeout(() => {
        window.location.href = "/";
      }, 1500);

    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  return (
    <main className="max-w-md mx-auto px-6 py-16">
      <div className="bg-[#1A1A1A] p-8 rounded-xl border border-gray-800">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
          />

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-6 text-gray-400">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-indigo-500 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}