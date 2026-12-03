import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";

export default function Signup() {
    const [fullname, setFullname] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [avatar, setAvatar] = useState(null);
    const [coverimg, setCoverimg] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("fullname", fullname);
            formData.append("username", username);
            formData.append("email", email);
            formData.append("password", password);
            if (avatar) formData.append("avatar", avatar);
            if (coverimg) formData.append("coverimg", coverimg);

            await authService.createAccount(formData);
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[85vh] px-4">
            <form
                onSubmit={handleSignup}
                className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl border border-zinc-800 space-y-4"
            >
                <h2 className="text-2xl font-bold text-center">Create MiniTube Account</h2>
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none"
                />

                <input
                    type="text"
                    placeholder="Username"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none"
                />

                <input
                    type="email"
                    placeholder="Email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none"
                />

                <input
                    type="password"
                    placeholder="Password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none"
                />

                <div>
                    <label className="text-xs text-zinc-400">Avatar Image (Required)</label>
                    <input
                        type="file"
                        accept="image/*"
                        required
                        onChange={(e) => setAvatar(e.target.files[0])}
                        className="w-full text-sm text-zinc-300 mt-1"
                    />
                </div>

                <div>
                    <label className="text-xs text-zinc-400">Cover Image (Optional)</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setCoverimg(e.target.files[0])}
                        className="w-full text-sm text-zinc-300 mt-1"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition cursor-pointer"
                >
                    {loading ? "Creating account..." : "Sign up"}
                </button>

                <p className="text-sm text-zinc-400 text-center">
                    Already have an account?{" "}
                    <Link to="/login" className="text-red-500 hover:underline">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}
