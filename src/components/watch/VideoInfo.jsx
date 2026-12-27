import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Forward, Bookmark, ThumbsUp, ThumbsDown } from 'lucide-react'
import { formatActionTime } from "../../utils/formatActionTime"
import { subscribeChannel, unsubscribeChannel } from '../../api/subscription.api'
import { toggleLikeReaction } from '../../api/like.api'
import useVideoStore from '../../store/videoStore'
import { formatCount } from '../../utils/formatCount'
import ThreeDotMenu from '../ui/ThreeDotMenu'
import SaveToPlaylist from '../action/SaveToPlaylist'
import ShareVideo from '../action/ShareVideo'
import useAuthStore from '../../store/authStore'
import SubscribePrompt from '../common/SubscribePrompt'

export default function VideoInfo() {

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [isOpen, setIsOpen] = useState(false)
    const [toggleMenu, setToggleMenu] = useState(false)
    const [isPromptOpen, setIsPromptOpen] = useState(null)

    const video = useVideoStore((s) => s.currentVideo)
    const updateSubscriptionStatus = useVideoStore((s) => s.updateSubscriptionStatus)
    const updateLikeStatus = useVideoStore((s) => s.updateLikeStatus)

    const viewsCount = formatCount(video?.views)
    const subscriberCount = formatCount(video?.owner?.subscribersCount || 0)

    const { isAuthenticated } = useAuthStore()
    const videoId = video?._id || null

    const handleSubscription = async (e) => {
        setLoading(true)
        if (!isAuthenticated) {
            setIsPromptOpen('subscribe')
            return
        }
        try {
            if (e.currentTarget.textContent === "Subscribe") {
                const { data } = await subscribeChannel(video?.owner.username)
                updateSubscriptionStatus(data?.subscribed)
            } else if (e.currentTarget.textContent === "Unsubscribe") {
                const { data } = await unsubscribeChannel(video?.owner.username)
                updateSubscriptionStatus(data?.subscribed)
            }
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false)
        }
    };

    const handleReaction = async (videoId, type) => {
        setLoading(true)
        if (!isAuthenticated) {
            setIsPromptOpen(type)
            return
        }
        try {
            const res = await toggleLikeReaction({
                targetId: videoId,
                type,
                targetType: "video"
            })
            updateLikeStatus(res.data.status)
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false)
        }
    };

    if (error) {
        return <p role="alert">Couldn’t load video info.</p>;
    }
    
    if (!video) return;

    if (video && loading) return (
        <div className="flex items-center justify-center">
            <LoadingScreen />
        </div>
    )

    return (
        <div>
            <div className='hidden md:block space-y-4 leading-none'>
                <p className='leading-none text-xl font-bold'>{video.title}</p>
                <div className='flex justify-between items-center'>
                    <div className='flex space-x-4'>
                        <Link to={`/@${video.owner.username}`}>
                            <img src={video.owner.avatar} className='rounded-full bg-yellow-500 h-10 w-10 hover:opacity-85 transition' />
                        </Link>
                        <div className='text-sm'>
                            <Link to={`@/${video.owner.username}`} className="font-semibold hover:underline">{video.owner.username}</Link>
                            <p className='text-gray-500 text-sm'>{subscriberCount} subscribers</p>
                        </div>
                        <div className='relative'>
                            <button
                                onClick={(e) => handleSubscription(e)}
                                className={`rounded-full ${video.owner.isSubscribed ? "bg-zinc-200 text-black" : "bg-black text-white"} text-sm font-semibold px-3 py-2 h-9`}
                            >{video.owner.isSubscribed ? "Unsubscribe" : "Subscribe"}</button>
                            {isPromptOpen === 'subscribe' && <SubscribePrompt action="subscribe" onClose={() => setIsPromptOpen(null)} />}
                        </div>
                    </div>
                    <div className='flex items-center space-x-2 font-semibold text-md h-9'>
                        <div>
                            <button
                                onClick={() => handleReaction(videoId, "like")}
                                className="relative bg-gray-100 cursor-pointer rounded-l-full border-r-1 border-gray-300 px-3 py-2">
                                <div className="flex space-x-2" >
                                    <ThumbsUp size={20} fill={video.isLiked ? "black" : "white"} />
                                    <p className="text-gray-500">{video.likesCount || 0}</p>
                                </div>
                                {isPromptOpen === 'like' && <SubscribePrompt action="like" onClose={() => setIsPromptOpen(null)} />}
                            </button>
                            <button
                                onClick={() => handleReaction(videoId, "dislike")}
                                className='relative bg-gray-100 cursor-pointer rounded-r-full px-3 py-2'>
                                <ThumbsDown size={20} fill={video.isDisliked ? "black" : "white"} />
                                {isPromptOpen === 'dislike' && <SubscribePrompt action="dislike" onClose={() => setIsPromptOpen(null)} />}
                            </button>
                        </div>
                        <div className='relative' >
                            <button
                                type='button'
                                aria-label='Save to PlayList'
                                onClick={() => {
                                    setIsPromptOpen('playlist')
                                    setToggleMenu(!toggleMenu)
                                }}
                                className='cursor-pointer bg-gray-100 rounded-full px-3 p-2'>
                                <Bookmark size={20} />
                            </button>
                            {toggleMenu && <SaveToPlaylist videoId={videoId} onClose={() => setToggleMenu(false)} />}
                            {isPromptOpen === 'playlist' && !isAuthenticated && <SubscribePrompt action="playlist" onClose={() => setIsPromptOpen(null)} />}
                        </div>
                        <div>
                            <button
                                type='button'
                                aria-label='Share video'
                                onClick={() => setIsOpen(!isOpen)}
                                className='flex cursor-pointer items-center space-x-4 rounded-full bg-gray-100 px-3 py-2'
                            >
                                <Forward size={20} />
                            </button>
                        </div>
                        <ThreeDotMenu
                            itemId={videoId}
                            options={[
                                { title: 'Report', icon: 'report' },
                                { title: 'Download', icon: 'download' }
                            ]} />
                    </div>
                </div>
                <div className='rounded-2xl bg-zinc-100 text-sm p-3'>
                    <p className='font-medium'>{viewsCount} views {formatActionTime(video.createdAt)} </p>
                    <p>{video.description}</p>
                </div>
            </div>
            <div className='md:hidden space-y-4 leading-none'>
                <div className='rounded-2xl bg-zinc-100 text-sm p-3'>
                    <p className='leading-none text-xl font-bold'>{video.title}</p>
                    <Link to={`/${video.owner.username}`} className="font-semibold hover:underline">@{video.owner.username}</Link>
                    <p className='font-medium'>{viewsCount} views {formatActionTime(video.createdAt)} </p>
                    <p>{video.description}</p>
                </div>
                <div className='flex justify-between items-center'>
                    <div className='flex space-x-4'>
                        <Link to={`/@${video.owner.username}`}>
                            <img src={video.owner.avatar} className='rounded-full bg-yellow-500 h-10 w-10 hover:opacity-85 transition' />
                        </Link>
                        <button
                            onClick={(e) => handleSubscription(e)}
                            className={`rounded-full ${video.owner.isSubscribed ? "bg-zinc-200 text-black" : "bg-black text-white"} text-sm font-semibold px-3 py-2 h-9`}
                        >{video.owner.isSubscribed ? "Unsubscribe" : "Subscribe"}</button>
                    </div>
                    <div className='flex items-center gap-2 font-semibold text-md h-9'>
                        <button
                            onClick={() => handleReaction(videoId, "like")}
                            className="relative bg-gray-100 cursor-pointer rounded-l-full border-r-1 border-gray-300 px-3 py-2">
                            <div className="flex space-x-2" >
                                <ThumbsUp size={20} fill={video.isLiked ? "black" : "white"} />
                                <p className="text-gray-500">{video.likesCount || 0}</p>
                            </div>
                            {isPromptOpen === 'like' && !isAuthenticated && <SubscribePrompt action="like" onClose={() => setIsPromptOpen(null)} />}
                        </button>
                        <button
                            onClick={() => handleReaction(videoId, "dislike")}
                            className='relative bg-gray-10 cursor-pointer rounded-r-full px-3 py-2'>
                            <ThumbsDown size={20} fill={video.isDisliked ? "black" : "white"} />
                            {isPromptOpen === 'dislike' && !isAuthenticated && <SubscribePrompt action="dislike" onClose={() => setIsPromptOpen(null)} />}
                        </button>
                        <div className='relative' >
                            <button onClick={() => setToggleMenu(!toggleMenu)} className='cursor-pointer bg-gray-100 rounded-full px-3 p-2'>
                                <Bookmark size={20} />
                            </button>
                            {toggleMenu && <SaveToPlaylist videoId={videoId} onClose={() => setToggleMenu(false)} />}
                        </div>
                        <div>
                            <button
                                type='button'
                                aria-label='Share video'
                                onClick={() => setIsOpen(!isOpen)}
                                className='flex cursor-pointer items-center space-x-4 rounded-full bg-gray-100 px-3 py-2'
                            >
                                <Forward size={20} />
                            </button>
                        </div>
                        <ThreeDotMenu
                            itemId={videoId}
                            options={[
                                { title: 'Report', icon: 'report' },
                                { title: 'Download', icon: 'download' }
                            ]} />
                    </div>
                </div>
            </div>
            {isOpen && <ShareVideo videoId={videoId} onClose={() => setIsOpen(false)} />}
        </div>
    )
}
