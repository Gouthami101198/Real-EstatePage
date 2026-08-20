import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    localStorage.setItem(
      "meneto-user",
      JSON.stringify({
        name: formData.name,
        email: formData.email,
      })
    );

    navigate("/");
  };

  return (
    <main className="min-h-screen bg-[#f7f8fa]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Image */}
        <div className="relative hidden lg:block">

          <img
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90"
            alt="Luxury home"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#071b31]/55" />

          <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">

            <Link to="/">
              <img
                src="/src/assets/images/logo.png"
                alt="Meneto"
                className="h-10 w-auto"
              />
            </Link>

            <div>

              <div className="script text-[45px] text-[#d8bb7c]">
                Your new beginning
              </div>

              <h1 className="serif max-w-lg text-5xl font-normal leading-tight">
                Create an account and discover extraordinary homes.
              </h1>

            </div>

          </div>

        </div>

        {/* Form */}
        <div className="flex items-center justify-center px-5 py-12 sm:px-10">

          <div className="w-full max-w-[440px]">

            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-xs text-gray-500 hover:text-[#d8bb7c] lg:hidden"
            >
              <ArrowLeft size={14} />
              Back to home
            </Link>

            <div className="mb-7">

              <div className="script text-[40px] text-[#d8bb7c]">
                Join Meneto
              </div>

              <h2 className="serif text-4xl font-normal text-[#17283c]">
                Create your account
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Save properties and manage your real-estate journey.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>

                <label className="mb-2 block text-xs font-medium">
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-md border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#d8bb7c]"
                  />

                </div>

              </div>

              {/* Email */}
              <div>

                <label className="mb-2 block text-xs font-medium">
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
                    className="w-full rounded-md border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#d8bb7c]"
                  />

                </div>

              </div>

              {/* Password */}
              <div>

                <label className="mb-2 block text-xs font-medium">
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
                    placeholder="Create a password"
                    className="w-full rounded-md border border-gray-200 bg-white py-3 pl-11 pr-11 text-sm outline-none focus:border-[#d8bb7c]"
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

              {/* Confirm */}
              <div>

                <label className="mb-2 block text-xs font-medium">
                  Confirm Password
                </label>

                <div className="relative">

                  <Lock
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full rounded-md border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#d8bb7c]"
                  />

                </div>

              </div>

              {error && (
                <p className="rounded-md bg-red-50 px-4 py-3 text-xs text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-2 w-full rounded-md bg-[#d8bb7c] py-3.5 text-xs font-medium uppercase tracking-[.15em] text-white hover:bg-[#c5a565]"
              >
                Create Account
              </button>

            </form>

            <p className="mt-6 text-center text-xs text-gray-500">

              Already have an account?{" "}

              <Link
                to="/login"
                className="font-medium text-[#a1844c] hover:underline"
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </div>

    </main>
  );
}