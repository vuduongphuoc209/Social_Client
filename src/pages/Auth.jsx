import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Star, Eye, EyeOff, Mail, Lock, User, UserCircle, ArrowRight, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    full_name: "",
    username: "",
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const response = await fetch(import.meta.env.VITE_BASEURL + endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("user", JSON.stringify(data.user));
        toast.success(data.message);
        window.location.href = "/";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Có lỗi xảy ra. Vui lòng thử lại.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: "",
      password: "",
      full_name: "",
      username: "",
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#4CD964]/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#4CD964]/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative w-full max-w-md flex flex-col items-center z-10">
        {/* Logo with animation */}
        <div className="mb-8 animate-fade-in">
          <img src={assets.logo} alt="logo" className="h-12 opacity-90 drop-shadow-sm" />
        </div>

        {/* Auth Form Card */}
        <div className="w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8 transition-all duration-300 hover:shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2 animate-slide-up">
              {isLogin ? "Chào mừng trở lại" : "Tạo tài khoản mới"}
            </h2>
            <p className="text-slate-500 text-sm animate-slide-up" style={{ animationDelay: "0.1s" }}>
              {isLogin ? "Đăng nhập để tiếp tục với cộng đồng" : "Tham gia cùng hơn 100,000+ người dùng"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-5 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <div className="relative">
                  <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CD964]/20 focus:border-[#4CD964] transition-all duration-200 bg-white/50"
                    placeholder="Họ tên của bạn"
                  />
                </div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CD964]/20 focus:border-[#4CD964] transition-all duration-200 bg-white/50"
                    placeholder="Tên đăng nhập"
                  />
                </div>
              </div>
            )}

            <div className="relative animate-slide-up" style={{ animationDelay: isLogin ? "0.2s" : "0.3s" }}>
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CD964]/20 focus:border-[#4CD964] transition-all duration-200 bg-white/50"
                placeholder="Email của bạn"
              />
            </div>

            <div className="relative animate-slide-up" style={{ animationDelay: isLogin ? "0.3s" : "0.4s" }}>
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4CD964]/20 focus:border-[#4CD964] transition-all duration-200 bg-white/50"
                placeholder="Mật khẩu"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-linear-to-r from-[#4CD964] to-[#43c657] hover:from-[#43c657] hover:to-[#3ab34d] text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 animate-slide-up shadow-lg shadow-[#4CD964]/20"
              style={{ animationDelay: isLogin ? "0.4s" : "0.5s" }}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Đang xử lý...</span>
                </>
              ) : (
                <>
                  <span>{isLogin ? "Đăng nhập" : "Đăng ký"}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Link */}
          <div className="mt-6 text-center animate-slide-up" style={{ animationDelay: isLogin ? "0.5s" : "0.6s" }}>
            <button
              onClick={toggleAuthMode}
              className="text-slate-600 hover:text-[#4CD964] transition-colors duration-200 font-medium"
            >
              {isLogin ? (
                <>
                  Chưa có tài khoản?
                  <span className="text-[#4CD964] font-semibold ml-1">Đăng ký ngay</span>
                </>
              ) : (
                <>
                  Đã có tài khoản?
                  <span className="text-[#4CD964] font-semibold ml-1">Đăng nhập</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Social Proof */}
        <div
          className="flex flex-col items-center mt-8 text-center space-y-3 animate-slide-up"
          style={{ animationDelay: "0.7s" }}
        >
          <div className="flex items-center gap-1">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-[#4CD964] fill-[#4CD964] animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
          </div>
          <p className="text-sm text-slate-500">
            Tham gia cùng <span className="font-semibold text-slate-700">100,000+</span> người dùng trên toàn thế giới
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Auth;
