import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import videoService from "../services/videoService";

export default function Home() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const query = searchParams.get("query") || "";
    const authStatus = useSelector((state) => state.auth.status);

    const formatDuration = (seconds) => {
        if (!seconds) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    useEffect(() => {
        if (!authStatus) {
            setLoading(false);
            return;
        }
        setLoading(true);
        videoService.getAllVideos(query)
            .then((docs) => setVideos(docs))
            .catch((err) => console.error("Error fetching videos:", err))
            .finally(() => setLoading(false));
    }, [authStatus, query]);

    if (!authStatus) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[75vh] text-center px-4">
                <h2 className="text-2xl font-bold mb-2">Welcome to MiniTube</h2>
                <p className="text-zinc-400 mb-5">Please login to watch and upload videos.</p>
                <Link to="/login" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-medium">
                    Login Now
                </Link>
            </div>
        );
    }

    if (loading) {
        return <div className="text-center p-12 text-zinc-400">Loading videos...</div>;
    }

    if (videos.length === 0) {
        return (
            <div className="text-center p-12 text-zinc-400">
                {query
                    ? `No videos found for "${query}".`
                    : "No videos found. Click + Create to upload your first video!"}
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            {query && (
                <p className="text-sm text-zinc-400 mb-5">
                    Showing results for <span className="text-white font-semibold">&quot;{query}&quot;</span>
                </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                    <Link
                        key={video._id}
                        to={`/watch/${video._id}`}
                        className="group flex flex-col gap-3"
                    >
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-900">
                            <img
                                src={video.thambnail}
                                alt={video.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                            <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
                                {formatDuration(video.duration)}
                            </span>
                        </div>

                        <div className="flex gap-3">
                            <img
                                src={video.owner?.avatar || "https://placeholder.com"}
                                alt={video.owner?.username}
                                className="w-9 h-9 rounded-full object-cover shrink-0 mt-0.5"
                            />
                            <div className="flex flex-col">
                                <h3 className="font-semibold text-white line-clamp-2 leading-snug group-hover:text-zinc-200">
                                    {video.title}
                                </h3>
                                <p className="text-sm text-zinc-400 mt-1">
                                    {video.owner?.fullname || video.owner?.username}
                                </p>
                                <p className="text-xs text-zinc-500">
                                    {video.views} views • {new Date(video.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
