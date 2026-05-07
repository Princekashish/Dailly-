"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/utils/api";

export default function AuthPage() {
     const router = useRouter()
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        if (!form.email.includes("@")) return "Enter a valid email";
        if (form.password.length < 6) return "Password must be at least 6 characters";
        return "";
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const err = validate();
        if (err) return setError(err);

        setError("");
        setLoading(true);

        try {
            const user = {
                email: form.email,
                password: form.password,
            };

            const response = await axios.post(
                `${API_BASE_URL}/api/v1/auth/login`,
                user,
                { withCredentials: true }
            );

            if (response.status === 202) {
                router.push("/products"); 
            }


        } catch (error) {
            console.log("Login failed", error);
            setError("Invalid email or password");
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br text-black  from-gray-50 to-gray-200 px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 transition-all duration-500">

                {/* Header */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-semibold">
                        {isLogin ? "Welcome back" : "Create account"}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        {isLogin ? "Login to continue" : "Sign up to get started"}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Email */}
                    <div>
                        <label className="text-sm font-medium text-gray-600">Email</label>
                        <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full mt-1 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black/20 transition"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm font-medium text-gray-600">Password</label>
                        <input
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full mt-1 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black/20 transition"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-sm text-red-500 animate-pulse">{error}</p>
                    )}

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 active:scale-95 transition flex items-center justify-center"
                    >
                        {loading ? (
                            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : isLogin ? (
                            "Login"
                        ) : (
                            "Sign Up"
                        )}
                    </button>
                </form>

                {/* Switch */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                    <button
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError("");
                        }}
                        className="text-black font-medium hover:underline transition"
                    >
                        {isLogin ? "Sign up" : "Login"}
                    </button>
                </p>
            </div>
        </div>
    );
}