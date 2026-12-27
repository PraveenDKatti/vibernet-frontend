import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { getSubscribedFeed } from '../../api/subscription.api'
import LoadingScreen from '../../components/common/LoadingScreen'
import VideoCard from '../../components/common/VideoCard'
import SkeletonLoader from '../../components/common/SkeletonLoader'

export default function Subscription() {
    const [subscriptions, setSubscriptions] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const { user } = useAuthStore()

    const navigate = useNavigate()

    useEffect(() => {
        async function fetchSubscriptionData() {
            setLoading(true)
            try {
                const { data } = await getSubscribedFeed()
                setSubscriptions(data || [])
            } catch (err) {
                setError(err.message || "Subscribed data not found")
            } finally {
                setLoading(false)
            }
        }
        fetchSubscriptionData()
    }, [user])

    if (error) {
        return (
            <p>{error.message}</p>
        )
    }

    if (loading) {
        return (
            <div className="grid grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="h-48">
                        <SkeletonLoader direct="column" />
                    </div>
                ))}
            </div>
        )
    }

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
                    {subscriptions.map((video) => (
                        <VideoCard
                            key={video._id}
                            video={video}
                            options={[
                                { title: 'Save to playlist', icon: 'saveToPlaylist' },
                                { title: 'Save to watch later', icon: 'watchLater' },
                                { title: 'Share', icon: 'share' },
                                { title: 'Download', icon: 'download' }
                            ]} />
                    ))
                    }
                    {loading && <LoadingScreen />}
                </div>
            )}
        </div>
    )
}