import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ThumbsUp, Trash2, Send } from "lucide-react";
import videoService from "../services/videoService";

export default function VideoDetail() {
    const { vedioid } = useParams();
    const currentUser = useSelector((state) => state.auth.userData);

    const [video, setVideo] = useState(null);
    const [comments, setComments] = useState([]);
    const [relatedVideos, setRelatedVideos] = useState([]);
    const [commentText, setCommentText] = useState("");
    const [subscribed, setSubscribed] = useState(false);
    const [loading, setLoading] = useState(true);

    const formatDuration = (seconds) => {
        if (!seconds) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    useEffect(() => {
        setLoading(true);
        Promise.all([
            videoService.getVideoById(vedioid),
            videoService.getComments(vedioid),
            videoService.getAllVideos()
        ])
            .then(([videoData, commentsData, allVideos]) => {
                setVideo(videoData);
                setComments(commentsData);
                setRelatedVideos(allVideos.filter((v) => v._id !== vedioid));
            })
            .catch((err) => console.error("Error loading video:", err))
            .finally(() => setLoading(false));
    }, [vedioid]);

    const handleLike = async () => {
        try {
            const res = await videoService.toggleLike(vedioid);
            setVideo((prev) => ({
                ...prev,
                isliked: res.isliked,
                likescount: res.isliked ? prev.likescount + 1 : prev.likescount - 1
            }));
        } catch (err) {
            console.error("Like error:", err);
        }
    };

    const handleSubscribe = async () => {
        if (!video?.owner?._id) return;
        try {
            const res = await videoService.toggleSubscribe(video.owner._id);
            setSubscribed(res.issubscribed);
        } catch (err) {
            alert(err.response?.data?.message || "Cannot subscribe");
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        try {
            await videoService.addComment(vedioid, commentText);
            setCommentText("");
            const updatedComments = await videoService.getComments(vedioid);
            setComments(updatedComments);
        } catch (err) {
            console.error("Comment error:", err);
        }
    };

    const handleDeleteComment = async (commentid) => {
        try {
            await videoService.deleteComment(commentid);
            setComments((prev) => prev.filter((c) => c._id !== commentid));
        } catch (err) {
            console.error("Delete comment error:", err);
        }
    };

        if (loading) {
        return <div className="text-center p-12 text-zinc-400">Loading video...</div>;
    }

    if (!video) {
        return <div className="text-center p-12 text-red-500">Video not found</div>;
    }

    const isOwnVideo = currentUser?._id === video.owner?._id;

    return (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-5">
                <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-zinc-800">
                    <video
                        key={video.vediofile}
                        src={video.vediofile}
                        poster={video.thambnail}
                        controls
                        autoPlay
                        className="w-full h-full object-contain"
                    />
                </div>

                <div className="space-y-4">
                    <h1 className="text-xl sm:text-2xl font-bold">{video.title}</h1>

                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                        <div className="flex items-center gap-3">
                            <img
                                src={video.owner?.avatar || "https://placeholder.com"}
                                alt={video.owner?.username}
                                className="w-11 h-11 rounded-full object-cover"
                            />
                            <div>
                                <h3 className="font-semibold text-white">
                                    {video.owner?.fullname || video.owner?.username}
                                </h3>
                                <p className="text-xs text-zinc-400">@{video.owner?.username}</p>
                            </div>

                            {!isOwnVideo && (
                                <button
                                    onClick={handleSubscribe}
                                    className={`ml-3 px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                                        subscribed
                                            ? "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                                            : "bg-white text-black hover:bg-zinc-200"
                                    }`}
                                >
                                    {subscribed ? "Subscribed" : "Subscribe"}
                                </button>
                            )}
                        </div>

                        <button
                            onClick={handleLike}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                                video.isliked
                                    ? "bg-blue-600 text-white"
                                    : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                            }`}
                        >
                            <ThumbsUp size={18} />
                            <span>{video.likescount || 0}</span>
                        </button>
                    </div>

                    <div className="bg-zinc-900 p-4 rounded-xl text-sm space-y-1">
                        <p className="font-semibold text-zinc-200">
                            {video.views} views • {new Date(video.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-zinc-300 whitespace-pre-line">{video.description}</p>
                    </div>
                </div>

                <div className="space-y-5 pt-2">
                    <h2 className="text-lg font-bold">{comments.length} Comments</h2>

                    <form onSubmit={handleAddComment} className="flex gap-3">
                        <input
                            type="text"
                            placeholder="Add a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            className="flex-1 bg-transparent border-b border-zinc-700 focus:border-white py-2 focus:outline-none text-sm"
                        />
                        <button
                            type="submit"
                            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full text-sm font-medium cursor-pointer"
                        >
                            <Send size={15} />
                            <span>Comment</span>
                        </button>
                    </form>

                    <div className="space-y-4">
                        {comments.map((comment) => (
                            <div
                                key={comment._id}
                                className="flex items-start justify-between gap-3 bg-zinc-900/60 p-3.5 rounded-xl"
                            >
                                <div className="flex gap-3">
                                    <img
                                        src={comment.owner?.avatar || "https://placeholder.com"}
                                        alt={comment.owner?.username}
                                        className="w-9 h-9 rounded-full object-cover shrink-0"
                                    />
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-semibold">
                                                @{comment.owner?.username}
                                            </span>
                                            <span className="text-xs text-zinc-500">
                                                {new Date(comment.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-zinc-300 mt-1">{comment.content}</p>
                                    </div>
                                </div>

                                {currentUser?._id === comment.owner?._id && (
                                    <button
                                        onClick={() => handleDeleteComment(comment._id)}
                                        title="Delete comment"
                                        className="text-zinc-500 hover:text-red-500 p-1 cursor-pointer"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="lg:col-span-4 space-y-3">
                <h2 className="text-base font-bold text-zinc-200 mb-3">More Videos</h2>
                {relatedVideos.length === 0 ? (
                    <p className="text-sm text-zinc-500">No other videos available.</p>
                ) : (
                    relatedVideos.map((item) => (
                        <Link
                            key={item._id}
                            to={`/watch/${item._id}`}
                            className="flex gap-3 group hover:bg-zinc-900/80 p-2 rounded-xl transition"
                        >
                            <div className="relative w-40 aspect-video rounded-lg overflow-hidden bg-zinc-900 shrink-0">
                                <img
                                    src={item.thambnail}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                />
                                <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[11px] px-1.5 py-0.5 rounded font-medium">
                                    {formatDuration(item.duration)}
                                </span>
                            </div>

                            <div className="flex flex-col justify-start min-w-0">
                                <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug group-hover:text-zinc-200">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-zinc-400 mt-1 truncate">
                                    {item.owner?.fullname || item.owner?.username}
                                </p>
                                <p className="text-xs text-zinc-500 mt-0.5">
                                    {item.views} views
                                </p>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
