import React, { useEffect, useState } from "react";
import { getUserPlaylists } from "../../../api/playlist.api";
import { useParams } from "react-router-dom";
import { EllipsisVertical } from "lucide-react";
import { formatActionTime } from "../../../utils/formatActionTime";

export default function PlaylistsTab() {

    const [channelPlaylists, setChannelPlaylists] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null)

    const { username: routeUsername } = useParams()
    const isValidRoute = routeUsername?.startsWith("@") && routeUsername.length > 1;
    const username = isValidRoute ? routeUsername.slice(1) : null;

    useEffect(() => {
        async function fetchChannelPlaylists() {
            setLoading(true);
            try {
                const { data } = await getUserPlaylists(username);
                setChannelPlaylists(data?.docs || []);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }
        fetchChannelPlaylists();
    }, [username]);

    if (error) {
        return <p role="alert" className="text-center">{error.message}</p>;
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">Loading playlists...</p>
            </div>
        );
    }

    if (!channelPlaylists.length) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">No Playlists found </p>
            </div>
        );
    }

    return (
        <div className="py-6">
            {/* 3 columns on laptop/desktop, 4 columns on big TV screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {channelPlaylists.map((pList) => (
                    <div key={pList._id} className="space-y-3 group cursor-pointer">

                        {/* Thumbnail */}
                        <div className="bg-gray-300 h-40 rounded-xl relative overflow-hidden">

                            {/* Videos Count */}
                            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                                {pList?.videos?.length || 0} Videos
                            </div>

                            {/* Menu Icon */}
                            <button className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition">
                                <EllipsisVertical size={16} className="text-white" />
                            </button>
                        </div>

                        {/* Playlist Info */}
                        <div className="space-y-1">
                            <p className="font-semibold text-sm line-clamp-1">
                                {pList?.title || "Untitled Playlist"}
                            </p>

                            <div className="text-xs text-gray-500 flex items-center gap-1">
                                <span>{pList?.videos?.length || 0} videos</span>
                                <span className="text-zinc-700">•</span>
                                <span>
                                    {pList?.updatedAt
                                        ? formatActionTime(pList.updatedAt)
                                        : "Recently updated"}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}