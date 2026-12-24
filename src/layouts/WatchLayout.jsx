import { Outlet } from "react-router-dom";
import TopBar from "../components/navigation/Topbar";
import { Suspense, useState } from "react";
import PageLoader from "../components/common/PageLoader";
import OverlaySidebar from "../components/navigation/OverlaySidebar";

export default function WatchLayout() {
    const [overlayOpen, setOverlayOpen] = useState(false);

    return (
        <div className="h-screen flex flex-col">
            {/* Top bar */}
            <TopBar onMenuClick={() => setOverlayOpen(true)} />

            {/* OverlaySidebar */}
            <OverlaySidebar overlayOpen={overlayOpen} onClose={() => setOverlayOpen(false)} />

            {/* Below top bar */}
            <div className="flex flex-1 overflow-hidden">
                {/* Main content */}
                <main className="flex-1 overflow-y-auto p-4">
                    <Suspense fallback={<PageLoader />}>
                        <Outlet />
                    </Suspense>
                </main>
            </div>
        </div>
    );
}
