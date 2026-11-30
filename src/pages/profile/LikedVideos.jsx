import { CircleChevronLeft, CircleChevronRight } from "lucide-react"
import { useEffect, useState } from "react"
import { getLikedVideos, toggleLikeReaction } from "../../api/like.api"
import { formatActionTime } from "../../utils/formatActionTime"
import { formatCount } from "../../utils/formatCount"
import SkeletonLoader from "../../components/common/SkeletonLoader"
import LoadingScreen from "../../components/common/LoadingScreen"
import ThreeDotMenu from "../../components/ui/ThreeDotMenu"
import { Link, useNavigate } from "react-router-dom"

export default function LikedVideos() {
    const [likedFeed, setLikedFeed] = useState() //liked videos
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const navigate = useNavigate()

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

    return (
        <div className="space-y-4 min-h-40">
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

            {likedFeed.length == 0 ?
                <p className="text-center">No liked videos</p> :
                <div className="grid grid-cols-4 gap-4">
                    {likedFeed.slice(0, 4).map((v) => {
                        const viewsCount = formatCount(v.views)

                        return (
                            <div key={v._id} className="space-y-2" onClick={() => navigate(`/watch/${v._id}`)} >
                                <div className="h-38 cursor-pointer"><img src={v.thumbnail} className="w-full h-full rounded-md" /></div>
                                <div className="flex space-x-4">
                                    <Link to={`/${v.owner.username}`} onClick={(e) => e.stopPropagation()}>
                                        <img src={v.owner.avatar} className="w-10 h-10 rounded-full" />
                                    </Link>
                                    <div className="flex-1">
                                        <p className="max-h-10 leading-tight font-semibold overflow-hidden">{v.title}</p>
                                        <Link to={`/${v.owner.username}`} onClick={(e) => e.stopPropagation()}>
                                            <p className="text-gray-500 text-sm hover:text-gray-700">{v.owner.username}</p>
                                        </Link>
                                        <p className='flex space-x-2 text-gray-500 text-sm'>
                                            <span>{viewsCount}</span>
                                            <span className="text-zinc-700">•</span>
                                            <span>{formatActionTime(v.createdAt)}</span>
                                        </p>
                                    </div>
                                    <ThreeDotMenu
                                        videoId={v._id}
                                        items={[
                                            { title: 'Save to playlist', icon: 'saveToPlaylist' },
                                            { title: 'Save to watch later', icon: 'watchLater' },
                                            { title: 'Share', icon: 'share' },
                                            {
                                                title: 'Remove from liked videos',
                                                icon: 'remove',
                                                onClick: async () => {
                                                    await toggleLikeReaction({ targetId: v._id, type: 'like', targetType: 'video' })
                                                    setLikedFeed((current) => current.filter((video) => video._id !== v._id))
                                                }
                                            },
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
