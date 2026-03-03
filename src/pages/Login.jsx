import React from "react";
import { assets } from "../assets/assets";
import { Star } from "lucide-react";
import { SignIn } from "@clerk/clerk-react";

const Login = () => {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6">

            {/* subtle background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,0,0,0.02),transparent_40%)]"></div>

            {/* Logo */}
            <img
                src={assets.logo}
                alt="logo"
                className="h-10 mb-10 opacity-90"
            />

            {/* Main Card */}
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-lg border border-slate-100 p-8">

                <div className="text-center mb-6">
                    <h1 className="text-2xl font-semibold text-slate-800">
                        Welcome to Puvi
                    </h1>
                    <p className="text-sm text-slate-500 mt-2">
                        A space to connect, share and feel at home.
                    </p>
                </div>

                {/* Clerk SignIn - giữ nguyên */}
                <SignIn />
            </div>

            {/* Social Proof - dưới card */}
            <div className="flex flex-col items-center mt-10 text-center">
                <div className="flex items-center gap-2">
                    {Array(5)
                        .fill(0)
                        .map((_, i) => (
                            <Star
                                key={i}
                                className="size-4 text-amber-400 fill-amber-400"
                            />
                        ))}
                </div>

                <p className="text-sm text-slate-500 mt-2">
                    Trusted by 100,000+ people worldwide
                </p>

                <img
                    src={assets.group_users}
                    alt=""
                    className="h-8 mt-3 opacity-80"
                />
            </div>

        </div>
    );
};

export default Login;