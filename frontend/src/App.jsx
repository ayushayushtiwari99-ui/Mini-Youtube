import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import authService from "./services/authService";
import { login, logout } from "./store/authslice";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(() => {
        authService.getCurrentUser()
            .then((userData) => {
                if (userData) {
                    dispatch(login({ userData }));
                } else {
                    dispatch(logout());
                }
            })
            .finally(() => setLoading(false));
    }, [dispatch]);

    return !loading ? (
        <div className="min-h-screen flex flex-col bg-[#0f0f0f] text-white">
            <Header />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    ) : (
        <div className="min-h-screen bg-[#0f0f0f] text-zinc-400 flex items-center justify-center">
            Loading MiniTube...
        </div>
    );
}

export default App;
