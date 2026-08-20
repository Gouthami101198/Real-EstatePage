import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Demo login
    localStorage.setItem(
      "meneto-user",
      JSON.stringify({
        email: formData.email,
      })
    );

    navigate("/");
  };

  return (
    <main className="min-h-screen bg-[#f7f8fa]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Image */}
        <div className="relative hidden lg:block">

          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90"
            alt="Luxury property"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#071b31]/55" />

          <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">

            <Link to="/" className="inline-block">
              <img
                src="/src/assets/images/logo.png"
                alt="Meneto"
                className="h-10 w-auto"
              />
            </Link>

            <div>
              <div className="script text-[45px] text-[#d8bb7c]">
                Welcome home
              </div>

              <h1 className="serif max-w-lg text-5xl font-normal leading-tight">
                Find a place where your story begins.
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                Discover exceptional properties and beautiful spaces
                with Meneto.
              </p>
            </div>

          </div>
        </div>

        {/* Login */}
        <div className="flex items-center justify-center px-5 py-12 sm:px-10">

          <div className="w-full max-w-[440px]">

            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-xs text-gray-500 hover:text-[#d8bb7c] lg:hidden"
            >
              <ArrowLeft size={14} />
              Back to home
            </Link>

            <div className="mb-8">

              <div className="script text-[40px] text-[#d8bb7c]">
                Welcome Back
              </div>

              <h2 className="serif text-4xl font-normal text-[#17283c]">
                Login to your account
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Access your saved properties and preferences.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Email */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#17283c]">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-md border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#d8bb7c]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#17283c]">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-md border border-gray-200 bg-white py-3 pl-11 pr-11 text-sm outline-none transition focus:border-[#d8bb7c]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>

                </div>
              </div>

              {/* Forgot */}
              <div className="flex justify-end">

                <Link
                  to="/forgot-password"
                  className="text-xs text-[#a1844c] hover:underline"
                >
                  Forgot Password?
                </Link>

              </div>

              {error && (
                <p className="rounded-md bg-red-50 px-4 py-3 text-xs text-red-600">
                  {error}
                </p>
              )}

              {/* Button */}
              <button
                type="submit"
                className="w-full rounded-md bg-[#d8bb7c] py-3.5 text-xs font-medium uppercase tracking-[.15em] text-white transition hover:bg-[#c5a565]"
              >
                Login
              </button>

            </form>

            <p className="mt-7 text-center text-xs text-gray-500">

              Don't have an account?{" "}

              <Link
                to="/signup"
                className="font-medium text-[#a1844c] hover:underline"
              >
                Create Account
              </Link>

            </p>

          </div>

        </div>

      </div>

    </main>
  );
}