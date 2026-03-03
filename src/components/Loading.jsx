import React from "react";

const Loading = ({ height = "100vh" }) => {
  return (
    <div
      style={{ height }}
      className="flex items-center justify-center bg-[#f6f7f8]"
    >
      <div className="flex flex-col items-center gap-4">

        {/* Spinner */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-4 border-[#4CD964]/20"></div>
          <div className="absolute inset-0 rounded-full border-4 border-[#4CD964] border-t-transparent animate-spin"></div>
        </div>

        {/* Optional subtle text */}
        <p className="text-sm text-slate-400 tracking-wide">
          Loading...
        </p>

      </div>
    </div>
  );
};

export default Loading;