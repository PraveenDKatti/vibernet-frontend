import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, ChevronDown } from 'lucide-react'
import { getSubscribedChannels, unsubscribeChannel } from '../../api/subscription.api'
import MenuModal from '../../components/ui/MenuModal'
import LoadingScreen from '../../components/common/LoadingScreen'
import { formatCount } from '../../utils/formatCount'

export default function SubscribedChannels() {
    const [sortType, setSortType] = useState('A-Z') // 'A-Z' | 'latest'
    const [channels, setChannels] = useState([])
    const [loading, setLoading] = useState(false) // Added loading state
    const [error, setError] = useState(null)

    const navigate = useNavigate()

    useEffect(() => {
        async function fetchChannelsData() {
            setLoading(true)
            try {
                const { data } = await getSubscribedChannels()
                const updatedData = (data || []).map(c => ({
                    ...c,
                    notificationPreference: "All" // Fallback if backend doesn't provide this yet
                }))
                setChannels(updatedData)
            } catch (error) {
                setError(error)
            } finally {
                setLoading(false)
            }
        }
        fetchChannelsData()
    }, [])

    async function handleSubscriptionOption(item, targetChannel) {
        if (item.label === "Unsubscribe") {
            try {
                await unsubscribeChannel(targetChannel.channelDetails.username)
                setChannels(prev => prev.filter(channel => channel.channelDetails._id !== targetChannel.channelDetails._id))
            } catch (error) {
                console.error("Failed to unsubscribe", error)
            }
            return
        }

        // Update ONLY the specific channel's notification setting inside the state array
        setChannels(prev =>
            prev.map(channel =>
                channel.channelDetails._id === targetChannel.channelDetails._id
                    ? { ...c, notificationPreference: item.label }
                    : c
            )
        )
    }

    if (!channels) {
        return <p className='text-center'>No channels data found.</p>
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (channels && loading) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">Loading channels...</p>
                <LoadingScreen />
            </div>
        );
    }

    return (
        <div className='space-y-6 mx-25'>
            {/* Header */}
            <div className='flex justify-between items-center h-20'>
                <p className='text-4xl font-bold'>All subscriptions</p>

                <MenuModal
                    definer={
                        <button className='flex justify-between items-center bg-zinc-200/60 hover:bg-zinc-200 rounded-full w-40 p-3 text-sm font-medium transition-all'>
                            <span className='flex space-x-2 items-center'>
                                <span>{sortType}</span>
                            </span>
                            <ChevronDown size={16} />
                        </button>
                    }
                >
                    {[
                        { label: "A-Z" },
                        { label: "Latest" },
                    ].map((item, index) => (
                        <button
                            key={index}
                            onClick={() => setSortType(item.label)}
                            className="w-35 flex items-center justify-between px-4 py-2.5 text-left hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                            <span className="flex gap-4 items-center">{item.label}</span>
                        </button>
                    ))}
                </MenuModal>
            </div>

            {/* Empty State */}
            {
                channels.length === 0 && (
                    <p className="mt-20 text-center text-xl font-semibold">
                        You haven't subscribed to anyone yet.
                    </p>
                )
            }

            {/* Channels Layout */}
            <div className='space-y-6'>
                {channels.map((channel) => {
                    const subscribersCount = formatCount(channel.channelDetails.subscribersCount)
                    return (
                        <div
                            key={channel.channelDetails._id}
                            className="flex justify-between items-center"
                        >
                            {/* Left Section */}
                            <div onClick={() => navigate(`/@${channel.channelDetails.username}`)} className='flex gap-4 items-center cursor-pointer'>
                                <img
                                    src={channel.channelDetails.avatar}
                                    alt={channel.channelDetails.username}
                                    className='w-26 h-26 rounded-full object-cover'
                                />
                                <div className='space-y-1'>
                                    <p className='font-semibold'>{channel.channelDetails.fullName}</p>
                                    <div className='flex gap-2 text-sm text-gray-600'>
                                        <p>@{channel.channelDetails.username}</p>
                                        <span>•</span>
                                        <p>{subscribersCount} subscribers</p>
                                    </div>
                                    <p className='text-sm text-gray-500 line-clamp-1'>{channel.channelDetails.description}</p>
                                </div>
                            </div>

                            {/* Subscription Settings */}
                            <MenuModal
                                definer={
                                    <button className='flex justify-between items-center bg-zinc-200/60 hover:bg-zinc-200 rounded-full w-40 p-3 text-sm font-medium transition-all'>
                                        <span className='flex space-x-2 items-center'>
                                            <Bell size={16} />
                                            <span>{channel.notificationPreference || "All"}</span>
                                        </span>
                                        <ChevronDown size={16} />
                                    </button>
                                }
                            >
                                {[
                                    { icon: <Bell size={18} />, label: "All" },
                                    { icon: <Bell size={18} />, label: "Personalized" },
                                    { icon: <Bell size={18} />, label: "None" },
                                    { icon: <Bell size={18} />, label: "Unsubscribe" },
                                ].map((item, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleSubscriptionOption(item, c)}
                                        className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                                    >
                                        <span className="flex gap-4 items-center">{item.icon} {item.label}</span>
                                    </button>
                                ))}
                            </MenuModal>
                        </div>
                    )
                })}
                {loading && <LoadingScreen />}
            </div>
        </div >
    )
}