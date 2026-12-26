import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getAllVideos } from "../../../api/video.api";
import VideoCard from "../../../components/common/VideoCard";
import NotFound from "../../NotFound";

export default function HomeTab() {
    let { username } = useParams();
    if (!username?.startsWith('@')) {
        return <NotFound />;
    }
    
    username = username.slice(1);

    const [videos, setVideos] = useState([0, 0]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        async function fetchChannelData() {
            try {
                setLoading(true);
                const resVideos = await getAllVideos({ username });
                setVideos(resVideos.data.docs);
            } catch (error) {
                console.error("Failed to fetch channel data:", error);
            } finally {
                setLoading(false);
            }
        }

        if (username) {
            fetchChannelData();
        }
    }, [username]);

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

    const featuredVideos = videos
    const latestVideos = videos;


    return (
        <div className="py-6 space-y-8">
            {/* Featured Video */}
            <div className="space-y-4">
                <p className="font-medium text-xl">Featured Videos</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {
                        featuredVideos.map((video) => {
                            return <VideoCard video={video} avatar={false} />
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