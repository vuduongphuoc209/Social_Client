import React from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Notification = ({t, message}) => {
    const navigate = useNavigate()
    
    return (
  <div
    className="max-w-md w-full bg-white rounded-2xl 
               shadow-md border border-slate-200 
               flex overflow-hidden 
               transition duration-200 hover:shadow-lg"
  >
    {/* Left Content */}
    <div className="flex-1 p-4">
      <div className="flex items-start gap-3">

        {/* Avatar */}
        <img
          src={
            message.from_user_id?.profile_picture ||
            `https://ui-avatars.com/api/?name=${message.from_user_id?.full_name || "User"}`
          }
          alt=""
          className="h-11 w-11 rounded-full object-cover"
        />

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 truncate">
            {message.from_user_id?.full_name || "Unknown User"}
          </p>

          <p className="text-sm text-slate-500 truncate mt-1">
            {message.text?.slice(0, 60) || "Sent a message"}
          </p>
        </div>

      </div>
    </div>

    {/* Right Action */}
    <button
      onClick={() => {
        navigate(`/messages/${message.from_user_id?._id}`);
        toast.dismiss(t.id);
      }}
      className="px-5 flex items-center 
                 bg-[#4CD964]/10 text-[#4CD964] 
                 text-sm font-semibold 
                 hover:bg-[#4CD964]/20 
                 transition"
    >
      Reply
    </button>
  </div>
);
}

export default Notification