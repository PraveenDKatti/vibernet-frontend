import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuthStore from "../../../store/authStore";
import { getAllVideos } from '../../../api/video.api';
import { formatActionTime } from "../../../utils/formatActionTime";
import { formatDuration } from "../../../utils/formatDuration";
import { formatCount } from "../../../utils/formatCount";
import ThreeDotMenu from "../../../components/ui/ThreeDotMenu";

export default function VideosTab() {
  const { username } = useParams();
  const { user } = useAuthStore();
  const navigate = useNavigate();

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
          const duration = formatDuration(video.duration)
          const viewsCount = formatCount(video.views)

          return (
            <div key={video._id} className="hover:bg-blue-50 rounded-2xl space-y-2 cursor-pointer" onClick={() => navigate(`/watch/${video._id}`)}>
              <div className="relative h-45 md:h-36">
                <img src={video.thumbnail} className='h-full w-full rounded-xl' />
                <div
                  className='absolute bg-black/60 text-white font-medium right-2 bottom-2 px-1 py-0.5 text-xs rounded-md'
                >{duration}
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div className="flex flex-1 space-x-3">
                  <img
                    src={video.owner.avatar}
                    alt={video.owner.username}
                    className='rounded-full w-10 h-10 object-cover cursor-pointer hover:opacity-85 transition shrink-0'
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/${video.owner.username}`);
                    }}
                  />
                  <div>
                    <p className="font-medium">{video.title}</p>
                    <p
                      className="text-sm text-gray-500 cursor-pointer hover:text-zinc-800 hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/${video.owner.username}`);
                      }}
                    >
                      {video.owner.username}
                    </p>
                    <div className='flex space-x-2 text-gray-500 text-sm'>
                      <span>{viewsCount}</span>
                      <span className="text-zinc-700">•</span>
                      <span>{formatActionTime(video.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <ThreeDotMenu
                  itemId={video._id}
                  items={[
                    { title: 'Save to playlist', icon: 'saveToPlaylist' },
                    { title: 'Save to watch later', icon: 'watchLater' },
                    { title: 'Share', icon: 'share' },
                    { title: 'Download', icon: 'download' }
                  ]} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
