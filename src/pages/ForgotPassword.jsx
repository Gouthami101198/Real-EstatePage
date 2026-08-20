import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#f7f8fa]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Image */}
        <div className="relative hidden lg:block">

          <img
            src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=90"
            alt="Luxury villa"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#071b31]/60" />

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
                Don't worry
              </div>

              <h1 className="serif max-w-lg text-5xl font-normal leading-tight">
                We'll help you get back into your account.
              </h1>

            </div>

          </div>

        </div>

        {/* Form */}
        <div className="flex items-center justify-center px-5 py-12 sm:px-10">

          <div className="w-full max-w-[440px]">

            <Link
              to="/login"
              className="mb-8 inline-flex items-center gap-2 text-xs text-gray-500 hover:text-[#d8bb7c]"
            >
              <ArrowLeft size={14} />
              Back to Login
            </Link>

            {!sent ? (
              <>
                <div className="mb-8">

                  <div className="script text-[40px] text-[#d8bb7c]">
                    Reset Access
                  </div>

                  <h2 className="serif text-4xl font-normal text-[#17283c]">
                    Forgot your password?
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Enter your email address and we'll send you
                    instructions to reset your password.
                  </p>

                </div>

                <form onSubmit={handleSubmit}>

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
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      placeholder="Enter your email"
                      className="w-full rounded-md border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#d8bb7c]"
                    />

                  </div>

                  {error && (
                    <p className="mt-3 rounded-md bg-red-50 px-4 py-3 text-xs text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-5 w-full rounded-md bg-[#d8bb7c] py-3.5 text-xs font-medium uppercase tracking-[.15em] text-white hover:bg-[#c5a565]"
                  >
                    Send Reset Link
                  </button>

                </form>
              </>
            ) : (
              <div className="text-center">

                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-50 text-green-600">
                  <CheckCircle size={30} />
                </div>

                <div className="script mt-6 text-[40px] text-[#d8bb7c]">
                  Check your inbox
                </div>

                <h2 className="serif text-4xl font-normal text-[#17283c]">
                  Reset link sent
                </h2>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  If an account exists for{" "}
                  <strong>{email}</strong>, you will receive
                  password reset instructions.
                </p>

                <Link
                  to="/login"
                  className="mt-7 inline-block rounded-md bg-[#d8bb7c] px-8 py-3 text-xs uppercase tracking-[.15em] text-white hover:bg-[#c5a565]"
                >
                  Back to Login
                </Link>

              </div>
            )}

          </div>

        </div>

      </div>

    </main>
  );
}