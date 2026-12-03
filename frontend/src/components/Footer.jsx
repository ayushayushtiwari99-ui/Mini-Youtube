import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-[#0f0f0f] border-t border-zinc-800/80 text-zinc-400 text-sm mt-12">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="bg-red-600 w-6 h-4 rounded flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[3.5px] border-t-transparent border-l-[6px] border-l-white border-b-[3.5px] border-b-transparent ml-0.5" />
                    </div>
                    <span className="font-semibold text-white">MiniTube</span>
                    <span className="text-zinc-500">• © {new Date().getFullYear()} All rights reserved.</span>
                </div>

                <div className="flex items-center gap-6 text-xs sm:text-sm">
                    <Link to="/" className="hover:text-white transition">
                        Home
                    </Link>
                    <Link to="/upload" className="hover:text-white transition">
                        Upload
                    </Link>
                    <Link to="/dashboard" className="hover:text-white transition">
                        Dashboard
                    </Link>
                </div>
            </div>
        </footer>
    );
}
