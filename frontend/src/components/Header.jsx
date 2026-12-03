import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Plus, LogOut, LogIn, User, Search } from "lucide-react";
import authService from "../services/authService";
import { logout } from "../store/authslice";

export default function Header() {
    const authStatus = useSelector((state) => state.auth.status);
    const userData = useSelector((state) => state.auth.userData);
    const [searchQuery, setSearchQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await authService.logout();
        dispatch(logout());
        navigate("/login");
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/?query=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            navigate("/");
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-[#0f0f0f] border-b border-zinc-800 px-3 sm:px-6 py-2.5">
            {/* Row 1: Logo & Action Buttons */}
            <div className="flex items-center justify-between gap-2 h-11">
                <div className="flex items-center gap-4 shrink-0">
                    <Link
                        to="/"
                        onClick={() => setSearchQuery("")}
                        className="flex items-center gap-1.5"
                    >
                        <div className="bg-red-600 w-8 h-6 rounded-lg flex items-center justify-center">
                            <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[9px] border-l-white border-b-[5px] border-b-transparent ml-0.5" />
                        </div>
                        <span className="text-lg sm:text-xl font-bold tracking-tight text-white">
                            MiniTube
                        </span>
                    </Link>

                    <NavLink
                        to="/"
                        onClick={() => setSearchQuery("")}
                        className={({ isActive }) =>
                            `hidden md:inline-block px-3.5 py-1.5 rounded-lg text-sm font-medium transition ${
                                isActive
                                    ? "bg-white text-black"
                                    : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                            }`
                        }
                    >
                        HOME
                    </NavLink>
                </div>

                {/* Desktop Search Bar (Hidden on Mobile) */}
                {authStatus && (
                    <form
                        onSubmit={handleSearch}
                        className="hidden md:flex flex-1 max-w-md items-center mx-4"
                    >
                        <input
                            type="text"
                            placeholder="Search videos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 rounded-l-full px-4 py-1.5 text-sm text-white focus:outline-none"
                        />
                        <button
                            type="submit"
                            title="Search"
                            className="bg-zinc-800 hover:bg-zinc-700 border border-l-0 border-zinc-700 rounded-r-full px-4 py-1.5 text-zinc-300 transition cursor-pointer"
                        >
                            <Search size={18} />
                        </button>
                    </form>
                )}

                {/* Right Action Buttons */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {authStatus ? (
                        <>
                            <Link
                                to="/upload"
                                title="Upload Video"
                                className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-white p-2 sm:px-3.5 sm:py-1.5 rounded-full text-sm font-medium transition"
                            >
                                <Plus size={18} />
                                <span className="hidden sm:inline">Create</span>
                            </Link>

                            <Link
                                to="/dashboard"
                                title="Profile & Dashboard"
                                className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 p-1 sm:pl-1.5 sm:pr-3 sm:py-1 rounded-full transition"
                            >
                                {userData?.avatar ? (
                                    <img
                                        src={userData.avatar}
                                        alt={userData.username}
                                        className="w-7 h-7 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-7 h-7 rounded-full bg-zinc-700 flex items-center justify-center">
                                        <User size={16} />
                                    </div>
                                )}
                                <span className="hidden sm:inline text-sm font-medium text-zinc-200">
                                    {userData?.username || "Profile"}
                                </span>
                            </Link>

                            <button
                                onClick={handleLogout}
                                title="Logout"
                                className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white p-2 sm:px-3.5 sm:py-1.5 rounded-full text-sm font-medium transition cursor-pointer"
                            >
                                <LogOut size={16} />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition"
                            >
                                <LogIn size={15} />
                                <span>Login</span>
                            </Link>
                            <Link
                                to="/signup"
                                className="bg-zinc-800 hover:bg-zinc-700 text-white px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition"
                            >
                                Signup
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* Row 2: Mobile Full-Width Search Bar (Visible only on Mobile) */}
            {authStatus && (
                <form
                    onSubmit={handleSearch}
                    className="flex md:hidden items-center mt-2.5"
                >
                    <input
                        type="text"
                        placeholder="Search videos..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-700 focus:border-blue-500 rounded-l-full px-4 py-1.5 text-sm text-white focus:outline-none"
                    />
                    <button
                        type="submit"
                        title="Search"
                        className="bg-zinc-800 hover:bg-zinc-700 border border-l-0 border-zinc-700 rounded-r-full px-4 py-1.5 text-zinc-300 transition cursor-pointer"
                    >
                        <Search size={18} />
                    </button>
                </form>
            )}
        </header>
    );
}
