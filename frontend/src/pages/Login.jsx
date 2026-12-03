import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import authService from "../services/authService";
import { login as authLogin } from "../store/authslice";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const response = await authService.login({ email, password });
            const userData = response?.data?.user;
            if (userData) {
                dispatch(authLogin({ userData }));
                navigate("/");
            }
        } catch (err) {
            setError(err.response?.data?.message || "Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh] px-4">
            <form
                onSubmit={handleLogin}
                className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl border border-zinc-800 space-y-5"
            >
                <h2 className="text-2xl font-bold text-center">Sign in to MiniTube</h2>
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <input
                    type="email"
                    placeholder="Email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
                />

                <input
                    type="password"
                    placeholder="Password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition cursor-pointer"
                >
                    {loading ? "Signing in..." : "Login"}
                </button>

                <p className="text-sm text-zinc-400 text-center">
                    Don&apos;t have an account?{" "}
                    <Link to="/signup" className="text-red-500 hover:underline">
                        Sign up
                    </Link>
                </p>
            </form>
        </div>
    );
}
