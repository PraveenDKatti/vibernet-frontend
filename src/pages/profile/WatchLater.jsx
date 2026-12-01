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
    
    const feed = watchLaterFeed.slice(0,4).map((item) => item.video)

    return (
        <ProfileVideoFeed
            error={error}
            loading={loading}
            title="Watch Later"
            subtitle="save to watch later"
            feed={feed}
            menuItems={menuItems}
            emptyMessage="No videos Found"
            fallbackErrorMessage="Something went wrong, videos can't be loaded"
        />
    )
};
