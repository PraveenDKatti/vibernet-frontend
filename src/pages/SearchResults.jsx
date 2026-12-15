import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import client from '../api/client'
import SkeletonLoader from '../components/common/SkeletonLoader'
import VideoCard from '../components/common/VideoCard'

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    const query = searchParams.get("search_query");

    useEffect(() => {
        const fetchSearchResults = async () => {
            if (!query) return;

            setLoading(true);
            try {
                const response = await client.get(`/videos?query=${query}`);
                const data = response?.data?.data?.docs || response?.data?.data || [];
                setVideos(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Search fetch error", error);
                setVideos([]);
            } finally {
                setLoading(false);
            }
        };

        fetchSearchResults();
    }, [query]);

    if (!videos.length) {
        return (
            <div className="flex justify-center items-center min-h-screen text-gray-500">
                No videos found.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 min-h-screen">
            {videos.map((video) => (
                <VideoCard
                    key={video._id}
                    video={video}
                    split={true}
                    options={[
                        { title: 'Save to playlist', icon: 'saveToPlaylist' },
                        { title: 'Save to watch later', icon: 'watchLater' },
                        { title: 'Share', icon: 'share' },
                        { title: 'Download', icon: 'download' }
                    ]} />
                ))
            }
            {loading && <SkeletonLoader />}
        </div>
    );
};

export default SearchResults;