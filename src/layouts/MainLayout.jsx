import { Outlet } from "react-router-dom";
import Sidebar from "../components/navigation/Sidebar";
import TopBar from "../components/navigation/Topbar";
import OverlaySidebar from "../components/navigation/OverlaySidebar";
import { Suspense, useState } from "react";
import PageLoader from "../components/common/PageLoader";

export default function MainLayout() {
    const [overlayOpen, setOverlayOpen] = useState(false);

    return (
        <div className="h-screen flex flex-col">

            {/* Top bar */}
            <TopBar onMenuClick={() => setOverlayOpen(true)} />

            {/* Overlay sidebar (conditional) */}
            <OverlaySidebar overlayOpen={overlayOpen} onClose={() => setOverlayOpen(false)} />

            {/* Below top bar */}
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />

                <main className="flex-1 overflow-y-auto px-4 sm:px-5 lg:px-6">
                    <Suspense fallback={<PageLoader />}>
                        <Outlet />
                    </Suspense>
                </main>
            </div>
        </div>
    );
}
