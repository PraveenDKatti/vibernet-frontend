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

    if (!likedFeed) return;

    if (loading) return (
        <div className="space-y-4">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">Liked Videos</p>
                    <p className="text-sm text-gray-500">videos you liked</p>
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

    if (error) return (
        <div>Someting went wrong</div>
    )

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

    return (
        <ProfileVideoFeed
            title="Liked Videos"
            subtitle="videos you liked"
            items={likedFeed}
            menuItems={menuItems}
            emptyMessage="No liked videos"
        />
    )
};
