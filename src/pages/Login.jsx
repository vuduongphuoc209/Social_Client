import React from "react";
import { assets } from "../assets/assets";
import { Star } from "lucide-react";
import { SignIn } from "@clerk/clerk-react";

const Login = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#f6f7f8] px-6 relative">
            {/* Brand Glow */}
            <div
                className="absolute inset-0 
                      bg-[radial-gradient(circle_at_50%_0%,rgba(76,217,100,0.08),transparent_50%)]"
            ></div>

            <div className="relative w-full max-w-md flex flex-col items-center">
                {/* Logo */}
                <img
                    src={assets.logo}
                    alt="logo"
                    className="h-10 mb-10 opacity-90"
                />

                {/* Clerk SignIn (NO WRAPPER CARD) */}
                <div className="w-100">
                    <SignIn
                        routing="hash"
                        fallbackRedirectUrl="/"
                        appearance={{
                            elements: {
                                card: "rounded-3xl shadow-md border border-slate-200",
                                headerTitle: "text-slate-800",
                                primaryButton:
                                    "bg-[#4CD964] hover:bg-[#43c657]",
                            },
                        }}
                    />
                </div>

                {/* Social Proof */}
                <div className="flex flex-col items-center mt-10 text-center space-y-2">
                    <div className="flex items-center gap-1">
                        {Array(5)
                            .fill(0)
                            .map((_, i) => (
                                <Star
                                    key={i}
                                    className="w-4 h-4 text-[#4CD964] fill-[#4CD964]"
                                />
                            ))}
                    </div>

                    <p className="text-sm text-slate-500">
                        Có hơn 100,000+ người dùng trên toàn thế giới
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
