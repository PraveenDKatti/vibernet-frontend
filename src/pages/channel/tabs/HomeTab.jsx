import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getAllVideos } from "../../../api/video.api";
import VideoCard from "../../../components/common/VideoCard";

export default function HomeTab() {
    
    const [videos, setVideos] = useState([0, 0]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)

    const { username: routeUsername } = useParams() 
    const isValidRoute = routeUsername?.startsWith("@") && routeUsername.length > 1;
    const username = isValidRoute ? routeUsername.slice(1) : null;

    const featuredVideos = videos
    const latestVideos = videos;

    useEffect(() => {
        async function fetchChannelData() {
            setLoading(true);
            try {
                const resVideos = await getAllVideos({ username });
                setVideos(resVideos.data.docs);
            } catch (error) {
                setError("Failed to fetch channel data:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchChannelData()
    }, [username]);

    if (error) {
        return <p role="alert">{error.message}</p>;
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">Loading channel...</p>
            </div>
        );
    }

    if (!videos.length) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">Videos not found</p>
            </div>
        );
    }

    return (
        <div className="py-6 space-y-8">
            {/* Featured Video */}
            <div className="space-y-4">
                <p className="font-medium text-xl">Featured Videos</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {
                        featuredVideos.map((video) => {
                            return <VideoCard key={video._id} video={video} avatar={false} />
                        })}
                </div>
            </div>

            {/* Latest Uploads */}
            <div className="space-y-4">
                <p className="font-medium text-xl">Latest Uploads</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {latestVideos.map((video) => (
                        <VideoCard
                            key={video._id}
                            video={video}
                            avatar={false}
                            optiond={[
                                { title: 'Save to playlist', icon: 'saveToPlaylist', },
                                { title: 'Save to watch later', icon: 'watchLater', },
                                { title: 'Share', icon: 'share', },
                                { title: 'Download', icon: 'download' }
                            ]} />
                    ))}
                </div>
            </div>
        </div>
    );
}