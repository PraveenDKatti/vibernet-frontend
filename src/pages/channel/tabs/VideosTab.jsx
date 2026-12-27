import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getAllVideos } from '../../../api/video.api';
import VideoCard from "../../../components/common/VideoCard";

export default function VideosTab() {

    const [channelVideos, setChannelVideos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null)

    const { username: routeUsername } = useParams()
    const isValidRoute = routeUsername?.startsWith("@") && routeUsername.length > 1;
    const username = isValidRoute ? routeUsername.slice(1) : null;

    useEffect(() => {
        async function fetchChannelData() {
            setLoading(true);
            try {
                const { data } = await getAllVideos({ username });
                setChannelVideos(data?.docs);
            } catch (error) {
                setError("Failed to fetch channel data:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchChannelData();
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

    if (!channelVideos.length) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">Videos not found</p>
            </div>
        );
    }

    return (
        <div className="py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {channelVideos.map((video) => (
                    <VideoCard
                        key={video._id}
                        video={video}
                        avatar={false}
                        titleOnly={true}
                        options={[
                            { title: 'Save to playlist', icon: 'saveToPlaylist', },
                            { title: 'Save to watch later', icon: 'watchLater', },
                            { title: 'Share', icon: 'share', },
                            { title: 'Download', icon: 'download' }
                        ]}
                    />
                ))}
            </div>
        </div>
    );
}
