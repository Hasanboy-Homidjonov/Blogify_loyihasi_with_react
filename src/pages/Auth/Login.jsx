import logo from "../../assets/imags/SVG.svg";
import luck from "../../assets/Imags/login.png";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { useState } from "react";

function Login() {
    let [showeys, setShoweys] = useState(false);

    return (
        <div className="flex w-full min-h-screen">

            {/* Chap tomon */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6!">

                <div className="w-full max-w-[400px] flex flex-col gap-7">

                    <Link to="/" className="flex items-center gap-2">
                        <img src={logo} alt="Logo" className="w-6" />
                        <span className="text-xl font-bold text-[#4F39F6]">
                            Blogify
                        </span>
                    </Link>

                    <Link to="/" className="text-sm text-gray-700 hover:text-indigo-600">
                        ← Back to Home
                    </Link>

                    <div className="border border-gray-200 rounded-xl p-7! shadow-sm">

                        <h1 className="text-2xl font-bold text-[#101828]">
                            Welcome Back
                        </h1>

                        <p className="text-sm text-gray-500 mt-2! mb-6!">
                            Enter your credentials to access your account
                        </p>

                        <form className="flex flex-col gap-5">

                            {/* Email */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full border border-gray-200 rounded-lg px-3! py-3! text-sm outline-none focus:border-indigo-600"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium">
                                    Password
                                </label>

                                <div className="flex justify-between items-center border border-gray-200 rounded-lg px-3! py-3! gap-2 focus-within:border-indigo-600">

                                    <input
                                        type={showeys ? "text" : "password"}
                                        placeholder="••••••••"
                                        className="w-full min-w-0 text-sm outline-none"
                                        required
                                    />

                                    <p
                                        onClick={() => setShoweys(!showeys)}
                                        className="cursor-pointer text-gray-500"
                                    >
                                        {showeys ? <FaEyeSlash /> : <FaEye />}
                                    </p>

                                </div>
                            </div>

                            {/* Login */}
                            <button
                                type="button"
                                className="w-full bg-[#4F39F6] text-white py-3! rounded-lg cursor-pointer hover:bg-indigo-700 shadow-sm transition-colors"
                            >
                                Login
                            </button>

                        </form>

                        <p className="text-center text-sm text-gray-500 mt-6!">
                            Don't have an account?{" "}

                            <Link
                                to="/auth/signup"
                                className="text-[#4F39F6] hover:underline"
                            >
                                Sign up
                            </Link>
                        </p>

                    </div>

                </div>

            </div>

            {/* O'ng tomon */}
            <div className="hidden lg:flex w-1/2 bg-[#F2F1FE] min-h-screen items-center justify-center p-8!">

                <div className="flex flex-col items-center text-center">

                    <img
                        src={luck}
                        alt="Login"
                        className="w-125 max-w-full h-auto"
                    />

                    <h4 className="text-2xl font-bold text-[#101828] -mt-5!">
                        Start Your Journey
                    </h4>

                    <p className="text-sm text-gray-500 mt-3!">
                        Join thousands of creators sharing their stories on Blogify
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Login