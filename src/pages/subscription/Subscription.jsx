import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatActionTime } from '../../utils/formatActionTime'
import useAuthStore from '../../store/authStore'
import { getSubscribedFeed } from '../../api/subscription.api'
import { formatDuration } from '../../utils/formatDuration'
import { formatCount } from '../../utils/formatCount'
import LoadingScreen from '../../components/common/LoadingScreen'
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'

export default function Subscription() {
    const [subscriptions, setSubscriptions] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const { user } = useAuthStore()

    const navigate = useNavigate()

    useEffect(() => {
        setLoading(true)
        setError(null)
        async function fetchSubscriptionData() {
            try {
                const response = await getSubscribedFeed()
                setSubscriptions(response?.data || [])
            } catch (err) {
                setError(err.message || "Subscribed data not found")
            } finally {
                setLoading(false)
            }
        }
        fetchSubscriptionData()
    }, [user])

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className='flex justify-between items-center h-20'>
                <p className='text-2xl font-bold'>Latest</p>
                <p
                    onClick={() => navigate('/profile/channels')}
                    className='py-2 px-3 rounded-full cursor-pointer text-sm font-medium bg-zinc-100 hover:bg-zinc-200'
                >
                    All subscriptions
                </p>
            </div>

            {/* Empty State */}
            {subscriptions.length === 0 && (
                <p className="mt-20 text-center text-xl font-semibold">
                    You haven't subscribed to anyone yet.
                </p>
            )}

            {subscriptions.length > 0 && (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6'>
                    {subscriptions.map((video) => {
                        const duration = formatDuration(video.duration)
                        const viewsCount = formatCount(video.views)

                        return (
                            <div
                                key={video._id}
                                className="hover:bg-blue-50 rounded-2xl space-y-2 cursor-pointer p-2"
                                onClick={() => navigate(`/watch/${video._id}`)}
                            >
                                <div className="relative h-52">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className='h-full w-full rounded-xl object-cover'
                                    />

                                    <div className='absolute bg-black/60 text-white font-medium right-2 bottom-2 px-1 py-0.5 text-xs rounded-md'>
                                        {duration}
                                    </div>
                                </div>

                                <div className="flex justify-between items-start">
                                    <div className="flex flex-1 space-x-3">
                                        <img
                                            src={video.ownerDetails?.avatar}
                                            alt={video.ownerDetails?.username}
                                            className='rounded-full w-10 h-10'
                                        />

                                        <div>
                                            <p className="font-medium line-clamp-2">
                                                {video.title}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {video.ownerDetails?.username}
                                            </p>

                                            <div className='flex space-x-2 text-gray-500 text-sm'>
                                                <span>{viewsCount}</span>
                                                <span>•</span>
                                                <span>
                                                    {formatActionTime(video.createdAt)}
                                                </span>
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
                    {loading && <LoadingScreen />}
                </div>
            )}
        </div>
    )
}