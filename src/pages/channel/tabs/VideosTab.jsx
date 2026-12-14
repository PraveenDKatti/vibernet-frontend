import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getAllVideos } from '../../../api/video.api';
import VideoCard from "../../../components/common/VideoCard";

export default function VideosTab() {
  const { username } = useParams();

  const [channelVideos, setChannelVideos] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    async function fetchChannelData() {
      try {
        setLoading(true);
        const resVideos = await getAllVideos({ username });
        setChannelVideos(resVideos.data.docs);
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
        {channelVideos.map((video) => {
            return <VideoCard video={video} avatar={false} titleOnly={false} />
        })}
      </div>
    </div>
  );
}
