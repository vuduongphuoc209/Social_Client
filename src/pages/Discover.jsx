import React, { useEffect, useState } from "react";
// import { dummyConnectionsData } from "../assets/assets";
import { Search } from "lucide-react";
import UserCard from "../components/Card/UserCard";
import { useAuth } from "@clerk/clerk-react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { fetchUser } from "../features/user/userSlice";
import Loading from "../components/Loading";

const Discover = () => {
    const dispatch = useDispatch()
    const [input, setInput] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const {getToken} = useAuth()

    const handleSearch = async (e) => {
        if (e.key === "Enter") {
           try {
            setUsers([])
            setLoading(true)
            const {data} = await api.post('/api/user/discover', {input} , {
                headers: {Authorization: `Bearer ${await getToken()}`}
            })
            data.success ? setUsers(data.users) : toast.error(data.message)
            setLoading(false)
            setInput('')
           } catch (error) {
            toast.error(error.message)
           }
           setLoading(false)
        }
    };

    useEffect(() => {
        getToken().then((token) => {
            dispatch(fetchUser(token))
        })
    }, [])

    return (
        <div className="min-h-screen bg-[#f6f7f8]">
  <div className="max-w-5xl mx-auto px-4 py-10">

    {/* Title */}
    <div className="mb-10">
      <h1 className="text-3xl font-semibold text-slate-900">
        Discover
      </h1>
      <p className="text-slate-500 mt-1 text-sm">
        Find inspiring people and grow your network
      </p>
    </div>

    {/* Search Card */}
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 mb-10">

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 
                           text-slate-400 w-5 h-5" />

        <input
          type="text"
          placeholder="Search by name, username, bio, or location..."
          className="w-full pl-12 pr-4 py-3 rounded-xl 
                     bg-slate-50 text-sm
                     border border-slate-200
                     focus:outline-none 
                     focus:ring-2 focus:ring-[#4CD964]/40
                     focus:border-[#4CD964]
                     transition"
          onChange={(e) => setInput(e.target.value)}
          value={input}
          onKeyUp={handleSearch}
        />
      </div>

    </div>

    {/* Results */}
    {users.length > 0 && (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <UserCard user={user} key={user._id} />
        ))}
      </div>
    )}

    {/* Empty State */}
    {!loading && users.length === 0 && (
      <div className="text-center mt-20 text-slate-400">
        <p className="text-sm">Start typing and press Enter to search</p>
      </div>
    )}

    {/* Loading */}
    {loading && <Loading height="60vh" />}
  </div>
</div>
    );
};

export default Discover;
