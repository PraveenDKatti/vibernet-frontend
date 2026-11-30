import { CircleChevronLeft, CircleChevronRight, Loader } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getWatchLaterVideos, removeFromWatchLater } from '../../api/watchlater.api'
import LoadingScreen from '../../components/common/LoadingScreen'
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import SkeletonLoader from '../../components/common/SkeletonLoader'
import { formatActionTime } from '../../utils/formatActionTime'
import { formatCount } from '../../utils/formatCount'
import { Link } from 'react-router-dom'

export default function LikedVideos() {
    const [watchLaterFeed, setWatchLaterFeed] = useState([]) //watch later videos
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchWatchList() {
            try {
                setLoading(true)
                const response = await getWatchLaterVideos()
                setWatchLaterFeed(response.data)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchWatchList()
    }, [])

    if (!watchLaterFeed) return;

    if (loading) return (
        <div className="space-y-4">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">Watch Later</p>
                    <p className="text-sm text-gray-500">save to watch later</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button className="w-20 rounded-full border border-gray-200">
                        View all
                    </button>
                    <CircleChevronLeft size={40} strokeWidth={0.6} className="text-gray-300" />
                    <CircleChevronRight size={40} strokeWidth={0.6} className="text-gray-300" />
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4 h-50">
                {Array.from({ length: 4 }).map((_, index) => <SkeletonLoader key={index} />)}
            </div>
        </div>
    )

    if (error) {
        <div>Something went wrong, videos can't be loaded</div>
    }

    return (
        <div className="space-y-4 min-h-40">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">Watch Later</p>
                    <p className="text-sm text-gray-500">save to watch later</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button className="w-20 rounded-full border border-gray-200">
                        View all
                    </button>
                    <CircleChevronLeft size={40} strokeWidth={0.6} className="text-gray-300" />
                    <CircleChevronRight size={40} strokeWidth={0.6} className="text-gray-300" />
                </div>
            </div>

            {watchLaterFeed.length == 0 ?
                <div className='text-center'>
                    <p>No videos Found</p>
                </div> :
                <div className="grid grid-cols-4 gap-4">
                    {watchLaterFeed.map((v) => {
                        const video = v.video
                        console.log(video)
                        const viewsCount = formatCount(video.views)
                        return (
                            <div key={video._id} onClick={() => navigate(`/watch/${video._id}`)} className="space-y-2">
                                <div className="h-38 cursor-pointer"><img src={video.thumbnail} className="w-full h-full rounded-md" /></div>
                                <div className="flex space-x-4">
                                    <Link to={`/${video.owner.username}`} onClick={(e) => e.stopPropagation()}>
                                        <img src={video.owner.avatar} className="w-10 h-10 rounded-full" />
                                    </Link>
                                    <div className="flex-1">
                                        <p className="max-h-10 leading-tight font-semibold overflow-hidden">{video.title}</p>
                                        <Link to={`/${video.owner.username}`} onClick={(e) => e.stopPropagation()}>
                                            <p className="text-gray-500 text-sm">{video.owner.username}</p>
                                        </Link>
                                        <p className='flex space-x-2 text-gray-500 text-sm'>
                                            <span>{viewsCount}</span>
                                            <span className="text-zinc-700">•</span>
                                            <span>{formatActionTime(video.createdAt)}</span>
                                        </p>
                                    </div>
                                    <ThreeDotMenu
                                        videoId={video._id}
                                        items={[
                                            { title: 'Save to playlist', icon: 'saveToPlaylist' },
                                            { title: 'Share', icon: 'share' },
                                            { title: 'Download', icon: 'download' },
                                            { title: 'Remove from Watch Later', icon: 'remove' }
                                        ]} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            }
        </div>
    );
};
