import React, { useState } from "react";
// import { dummyUserData } from "../assets/assets";
import { Pencil } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../features/user/userSlice";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";

const ProfileModal = ({ setShowEdit }) => {

    const dispatch = useDispatch()
    const {getToken} = useAuth()

    const user = useSelector((state) => state.user.value);
    const [editForm, setEditForm] = useState({
        username: user.username,
        bio: user.bio,
        location: user.location,
        profile_picture: null,
        full_name: user.full_name,
        cover_photo: null,
    });

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        try {

            const userData = new FormData();
            const {full_name, username, bio, location, profile_picture, cover_photo} = editForm;

            userData.append("username", username)
            userData.append("bio", bio)
            userData.append("location", location)
            userData.append("full_name", full_name)
            profile_picture && userData.append('profile', profile_picture)
            cover_photo && userData.append('cover', cover_photo)

            const token = await getToken();
            const result = await dispatch(updateUser({userData: userData, token}))
            
            if (result.payload) {
                setShowEdit(false)
            }
        } catch (error) {
            toast.error(error.message || "Failed to update profile")
        }
    };

    return (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">

    <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-xl p-8">

      <h1 className="text-2xl font-semibold text-slate-800 mb-8">
        Edit Profile
      </h1>

      <form
        className="space-y-6"
        onSubmit={(e) =>
          toast.promise(handleSaveProfile(e), {
            loading: "Saving...",
            success: "Profile updated successfully",
            error: "Failed to update profile",
          })
        }
      >

        {/* Inputs */}
        <input
          type="text"
          value={editForm.full_name}
          onChange={(e) =>
            setEditForm({ ...editForm, full_name: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-slate-300 transition"
          placeholder="Full name"
        />

        <input
          type="text"
          value={editForm.username}
          onChange={(e) =>
            setEditForm({ ...editForm, username: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-slate-300 transition"
          placeholder="Username"
        />

        <textarea
          rows={3}
          value={editForm.bio}
          onChange={(e) =>
            setEditForm({ ...editForm, bio: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-slate-300 transition"
          placeholder="Bio"
        />

        <input
          type="text"
          value={editForm.location}
          onChange={(e) =>
            setEditForm({ ...editForm, location: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-slate-300 transition"
          placeholder="Location"
        />

        {/* BUTTONS */}
        <div className="flex justify-end gap-4 pt-6">
          <button
            type="button"
            onClick={() => setShowEdit(false)}
            className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  </div>
);
};

export default ProfileModal;
