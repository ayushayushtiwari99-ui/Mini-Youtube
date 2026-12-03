import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload } from "lucide-react";
import videoService from "../services/videoService";

export default function UploadVideo() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [vediofile, setVediofile] = useState(null);
    const [thambnail, setThambnail] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleUpload = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("vediofile", vediofile);
            formData.append("thambnail", thambnail);

            const created = await videoService.uploadVideo(formData);
            if (created?._id) {
                navigate(`/watch/${created._id}`);
            } else {
                navigate("/");
            }
        } catch (err) {
            setError(err.response?.data?.message || "Video upload failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-10">
            <form
                onSubmit={handleUpload}
                className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 space-y-5"
            >
                <div className="flex items-center gap-2 text-xl font-bold">
                    <Upload className="text-red-500" />
                    <h2>Upload New Video</h2>
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <div>
                    <label className="text-sm text-zinc-400">Title</label>
                    <input
                        type="text"
                        placeholder="Enter video title"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-3 mt-1 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none"
                    />
                </div>

                <div>
                    <label className="text-sm text-zinc-400">Description</label>
                    <textarea
                        rows="4"
                        placeholder="Tell viewers about your video"
                        required
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-3 mt-1 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-zinc-800/60 p-4 rounded-xl border border-zinc-700">
                        <label className="text-sm font-medium text-zinc-300 block mb-2">
                            Video File (MP4)
                        </label>
                        <input
                            type="file"
                            accept="video/*"
                            required
                            onChange={(e) => setVediofile(e.target.files[0])}
                            className="w-full text-xs text-zinc-400"
                        />
                    </div>

                    <div className="bg-zinc-800/60 p-4 rounded-xl border border-zinc-700">
                        <label className="text-sm font-medium text-zinc-300 block mb-2">
                            Thumbnail Image
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            required
                            onChange={(e) => setThambnail(e.target.files[0])}
                            className="w-full text-xs text-zinc-400"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition cursor-pointer"
                >
                    {loading ? "Uploading to Cloudinary... Please wait" : "Publish Video"}
                </button>
            </form>
        </div>
    );
}
