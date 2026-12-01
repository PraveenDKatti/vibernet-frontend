import { CircleChevronLeft, CircleChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getWatchLaterVideos, removeFromWatchLater } from '../../api/watchlater.api'
import ProfileVideoFeed from '../../components/common/ProfileVideoFeed'
import SkeletonLoader from '../../components/common/SkeletonLoader'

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

    const menuItems = (video) => [
        { title: 'Save to playlist', icon: 'saveToPlaylist' },
        { title: 'Share', icon: 'share' },
        { title: 'Download', icon: 'download' },
        {
            title: 'Remove from watch later',
            icon: 'remove',
            onClick: async()=>{
                const watchLaterItem = watchLaterFeed.find((item) => item.video._id == video._id )
                console.log(watchLaterItem)
                await removeFromWatchLater(watchLaterItem.video._id)
                setWatchLaterFeed((current) => current.filter((item) => item._id !== watchLaterItem._id))
            }
        }
    ]

    return (
        <ProfileVideoFeed
            title="Watch Later"
            subtitle="save to watch later"
            items={watchLaterFeed.map((item) => item.video)}
            menuItems={menuItems}
            emptyMessage="No videos Found"
        />
    )
};
