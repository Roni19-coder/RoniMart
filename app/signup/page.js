"use client";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (
            !form.name ||
            !form.email ||
            !form.password ||
            !form.confirmPassword
        ) {
            toast.error("All fields are required");
            return;
        }
        if (form.password !== form.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }
        try {
            const response = await fetch("/api/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                }),
            });
            const data = await response.json();
            if (!response.ok) {
                toast.error(data.message);
                return;
            }
            toast.success(data.message);
            setForm({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
            });
            setTimeout(() => {
                router.push("/login");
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
                    Sign Up
                </h1>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                    />

                    <input
                        type="password"
                        placeholder="Create Password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                    />

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#2A2A2A] border border-gray-700"
                    />

                    <button
                        className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg"
                    >
                        Create Account
                    </button>
                </form>
                <p className="text-center mt-6 text-gray-400">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="text-indigo-500 hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </main>
    );
}