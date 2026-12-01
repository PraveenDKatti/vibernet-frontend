import { CircleChevronLeft, CircleChevronRight } from "lucide-react"
import { useEffect, useState } from "react"
import { getLikedVideos, toggleLikeReaction } from "../../api/like.api"
import ProfileVideoFeed from "../../components/common/ProfileVideoFeed"
import SkeletonLoader from "../../components/common/SkeletonLoader"

export default function LikedVideos() {
    const [likedFeed, setLikedFeed] = useState() //liked videos
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchLikedVideos() {
            setLoading(true)
            try {
                const response = await getLikedVideos()
                setLikedFeed(response.data)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchLikedVideos()
    }, [])

    const menuItems = (video) => [
        { title: 'Save to playlist', icon: 'saveToPlaylist' },
        { title: 'Save to watch later', icon: 'watchLater' },
        { title: 'Share', icon: 'share' },
        {
            title: 'Remove from liked videos',
            icon: 'remove',
            onClick: async () => {
                await toggleLikeReaction({ targetId: video._id, type: 'like', targetType: 'video' })
                setLikedFeed((current) => current.filter((item) => item._id !== video._id))
            }
        },
    ]

    const feed = likedFeed?.slice(0,4)

    return (
        <ProfileVideoFeed
            error={error}
            loading={loading}
            title="Liked Videos"
            subtitle="videos you liked"
            feed={feed}
            menuItems={menuItems}
            emptyMessage="No liked videos"
            fallbackErrorMessage="something went wrong, couldn't load liked videos"
        />
    )
};
