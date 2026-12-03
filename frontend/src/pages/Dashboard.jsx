import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Eye, Users, Video, ThumbsUp, Trash2, EyeOff, History, Pencil, X } from "lucide-react";
import videoService from "../services/videoService";
import authService from "../services/authService";
import { login } from "../store/authslice";

export default function Dashboard() {
    const userData = useSelector((state) => state.auth.userData);
    const dispatch = useDispatch();

    const [stats, setStats] = useState(null);
    const [videos, setVideos] = useState([]);
    const [history, setHistory] = useState([]);
    const [activeTab, setActiveTab] = useState("videos");
    const [loading, setLoading] = useState(true);

    const [showProfileModal, setShowProfileModal] = useState(false);
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [avatarFile, setAvatarFile] = useState(null);
    const [coverFile, setCoverFile] = useState(null);
    const [updatingProfile, setUpdatingProfile] = useState(false);

    const [editingVideo, setEditingVideo] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDesc, setEditDesc] = useState("");
    const [editThumb, setEditThumb] = useState(null);
    const [updatingVideo, setUpdatingVideo] = useState(false);

        useEffect(() => {
        Promise.all([
            videoService.getChannelStats(),
            videoService.getChannelVideos(),
            videoService.getWatchHistory()
        ])
            .then(([statsData, videosData, historyData]) => {
                setStats(statsData);
                setVideos(videosData);
                setHistory(historyData);
            })
            .catch((err) => console.error("Dashboard error:", err))
            .finally(() => setLoading(false));
    }, []);

    const openProfileModal = () => {
        setFullname(userData?.fullname || "");
        setEmail(userData?.email || "");
        setAvatarFile(null);
        setCoverFile(null);
        setShowProfileModal(true);
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setUpdatingProfile(true);
        try {
            let updatedUser = await authService.updateAccount({ fullname, email });
            if (avatarFile) {
                const fd = new FormData();
                fd.append("avatar", avatarFile);
                updatedUser = await authService.updateAvatar(fd);
            }
            if (coverFile) {
                const fd = new FormData();
                fd.append("cover", coverFile);
                updatedUser = await authService.updateCover(fd);
            }
            dispatch(login({ userData: updatedUser }));
            setShowProfileModal(false);
        } catch (err) {
            alert(err.response?.data?.message || "Profile update failed");
        } finally {
            setUpdatingProfile(false);
        }
    };

    const openEditVideoModal = (v) => {
        setEditingVideo(v);
        setEditTitle(v.title);
        setEditDesc(v.description || "");
        setEditThumb(null);
    };

    const handleVideoUpdate = async (e) => {
        e.preventDefault();
        if (!editingVideo) return;
        setUpdatingVideo(true);
        try {
            const fd = new FormData();
            fd.append("title", editTitle);
            fd.append("description", editDesc);
            if (editThumb) fd.append("thambnail", editThumb);

            const updated = await videoService.updateVideo(editingVideo._id, fd);
            setVideos((prev) => prev.map((v) => (v._id === updated._id ? updated : v)));
            setEditingVideo(null);
        } catch (err) {
            alert(err.response?.data?.message || "Video update failed");
        } finally {
            setUpdatingVideo(false);
        }
    };

    const handleTogglePublish = async (vedioid) => {
        try {
            const updated = await videoService.togglePublish(vedioid);
            setVideos((prev) =>
                prev.map((v) => (v._id === vedioid ? { ...v, ispublished: updated.ispublished } : v))
            );
        } catch (err) {
            console.error("Toggle publish error:", err);
        }
    };

    const handleDelete = async (vedioid) => {
        if (!window.confirm("Are you sure you want to delete this video?")) return;
        try {
            await videoService.deleteVideo(vedioid);
            setVideos((prev) => prev.filter((v) => v._id !== vedioid));
        } catch (err) {
            console.error("Delete video error:", err);
        }
    };
    
        if (loading) {
        return <div className="text-center p-12 text-zinc-400">Loading Channel Dashboard...</div>;
    }

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
                {userData?.cover && (
                    <img src={userData.cover} alt="Cover" className="w-full h-36 object-cover" />
                )}
                <div className="p-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <img
                            src={userData?.avatar || "https://placeholder.com"}
                            alt={userData?.username}
                            className="w-16 h-16 rounded-full object-cover border-2 border-zinc-700"
                        />
                        <div>
                            <h1 className="text-2xl font-bold">{userData?.fullname}</h1>
                            <p className="text-sm text-zinc-400">@{userData?.username} • {userData?.email}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={openProfileModal}
                            className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer"
                        >
                            <Pencil size={15} />
                            <span>Edit Profile</span>
                        </button>
                        <Link
                            to="/upload"
                            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold"
                        >
                            + Upload Video
                        </Link>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-800 space-y-1">
                    <div className="flex items-center gap-2 text-zinc-400 text-sm">
                        <Eye size={16} /> <span>Total Views</span>
                    </div>
                    <p className="text-2xl font-bold">{stats?.totalviews || 0}</p>
                </div>

                <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-800 space-y-1">
                    <div className="flex items-center gap-2 text-zinc-400 text-sm">
                        <Users size={16} /> <span>Subscribers</span>
                    </div>
                    <p className="text-2xl font-bold">{stats?.totalsubscribers || 0}</p>
                </div>

                <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-800 space-y-1">
                    <div className="flex items-center gap-2 text-zinc-400 text-sm">
                        <Video size={16} /> <span>Total Videos</span>
                    </div>
                    <p className="text-2xl font-bold">{stats?.totalvedios || 0}</p>
                </div>

                <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-800 space-y-1">
                    <div className="flex items-center gap-2 text-zinc-400 text-sm">
                        <ThumbsUp size={16} /> <span>Total Likes</span>
                    </div>
                    <p className="text-2xl font-bold">{stats?.totallikes || 0}</p>
                </div>
            </div>

            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
                <div className="p-4 border-b border-zinc-800 flex items-center gap-3">
                    <button
                        onClick={() => setActiveTab("videos")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                            activeTab === "videos"
                                ? "bg-white text-black"
                                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                        }`}
                    >
                        <Video size={16} />
                        <span>My Videos ({videos.length})</span>
                    </button>

                    <button
                        onClick={() => setActiveTab("history")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                            activeTab === "history"
                                ? "bg-white text-black"
                                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                        }`}
                    >
                        <History size={16} />
                        <span>Watch History ({history.length})</span>
                    </button>
                </div>

                {activeTab === "videos" ? (
                    videos.length === 0 ? (
                        <p className="p-6 text-sm text-zinc-400">You haven&apos;t uploaded any videos yet.</p>
                    ) : (
                        <div className="divide-y divide-zinc-800">
                            {videos.map((v) => (
                                <div key={v._id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                                    <Link to={`/watch/${v._id}`} className="flex items-center gap-3 min-w-0">
                                        <img
                                            src={v.thambnail}
                                            alt={v.title}
                                            className="w-28 aspect-video rounded-lg object-cover shrink-0"
                                        />
                                        <div className="min-w-0">
                                            <h3 className="font-semibold text-white truncate">{v.title}</h3>
                                            <p className="text-xs text-zinc-400 mt-1">
                                                {v.views} views • {new Date(v.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </Link>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleTogglePublish(v._id)}
                                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                                                v.ispublished
                                                    ? "bg-emerald-500/20 text-emerald-400"
                                                    : "bg-amber-500/20 text-amber-400"
                                            }`}
                                        >
                                            {v.ispublished ? <Eye size={14} /> : <EyeOff size={14} />}
                                            <span>{v.ispublished ? "Public" : "Private"}</span>
                                        </button>

                                        <button
                                            onClick={() => openEditVideoModal(v)}
                                            title="Edit Video"
                                            className="p-2 text-zinc-400 hover:text-blue-400 cursor-pointer"
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            onClick={() => handleDelete(v._id)}
                                            title="Delete Video"
                                            className="p-2 text-zinc-400 hover:text-red-500 cursor-pointer"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                ) : history.length === 0 ? (
                    <p className="p-6 text-sm text-zinc-400">No watch history yet. Watch a video to see it here!</p>
                ) : (
                    <div className="divide-y divide-zinc-800">
                        {history.map((item) => (
                            <Link
                                key={item._id}
                                to={`/watch/${item._id}`}
                                className="p-4 flex items-center gap-4 hover:bg-zinc-800/50 transition"
                            >
                                <img
                                    src={item.thambnail}
                                    alt={item.title}
                                    className="w-28 aspect-video rounded-lg object-cover shrink-0"
                                />
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-white truncate">{item.title}</h3>
                                    <p className="text-xs text-zinc-400 mt-1">
                                        {item.owner?.fullname || item.owner?.username} • {item.views} views
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                    )}
        </div>
                            {showProfileModal && (
                <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
                    <form
                        onSubmit={handleProfileUpdate}
                        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold">Edit Profile</h3>
                            <button
                                type="button"
                                onClick={() => setShowProfileModal(false)}
                                className="text-zinc-400 hover:text-white cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400">Full Name</label>
                            <input
                                type="text"
                                required
                                value={fullname}
                                onChange={(e) => setFullname(e.target.value)}
                                className="w-full p-2.5 mt-1 rounded-lg bg-zinc-800 border border-zinc-700 text-sm"
                            />
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400">Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-2.5 mt-1 rounded-lg bg-zinc-800 border border-zinc-700 text-sm"
                            />
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400">New Avatar (Optional)</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setAvatarFile(e.target.files[0])}
                                className="w-full text-xs text-zinc-300 mt-1"
                            />
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400">New Cover Image (Optional)</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setCoverFile(e.target.files[0])}
                                className="w-full text-xs text-zinc-300 mt-1"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={updatingProfile}
                            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold cursor-pointer"
                        >
                            {updatingProfile ? "Updating..." : "Save Profile Changes"}
                        </button>
                    </form>
                </div>
            )}

            {editingVideo && (
                <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
                    <form
                        onSubmit={handleVideoUpdate}
                        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold">Edit Video</h3>
                            <button
                                type="button"
                                onClick={() => setEditingVideo(null)}
                                className="text-zinc-400 hover:text-white cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400">Title</label>
                            <input
                                type="text"
                                required
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="w-full p-2.5 mt-1 rounded-lg bg-zinc-800 border border-zinc-700 text-sm"
                            />
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400">Description</label>
                            <textarea
                                rows="3"
                                required
                                value={editDesc}
                                onChange={(e) => setEditDesc(e.target.value)}
                                className="w-full p-2.5 mt-1 rounded-lg bg-zinc-800 border border-zinc-700 text-sm"
                            />
                        </div>

                        <div>
                            <label className="text-xs text-zinc-400">New Thumbnail (Optional)</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setEditThumb(e.target.files[0])}
                                className="w-full text-xs text-zinc-300 mt-1"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={updatingVideo}
                            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold cursor-pointer"
                        >
                            {updatingVideo ? "Saving..." : "Update Video"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}


