import { Pause, Search, Trash } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SkeletonLoader from '../../components/common/SkeletonLoader'
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import useWatchHistory from '../../hooks/profile/useWatchHistory'
import { formatCount } from '../../utils/formatCount'

export default function History() {
    const watchHistory = useWatchHistory()
    const [query, setQuery] = useState('')
    const navigate = useNavigate()
    const {
        error,
        loading,
        feed = [],
        menuItems,
        pageTitle,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.',
    } = watchHistory
    const videos = Array.isArray(feed)
        ? feed.map((item) => item?.video).filter(Boolean)
        : []
    const filteredVideos = videos.filter((video) => {
        const searchTerm = query.trim().toLowerCase()
        return !searchTerm
            || video.title?.toLowerCase().includes(searchTerm)
            || video.owner?.username?.toLowerCase().includes(searchTerm)
    })

    if (error) {
        return (
            <div role="alert" className="py-8 text-center font-medium text-red-600">
                {error.message || fallbackErrorMessage}
            </div>
        )
    }

    if (loading) {
        return (
            <div className="space-y-6 py-6">
                <div className="h-10 w-48 animate-pulse rounded bg-gray-200" />
                <div className="grid gap-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="h-32">
                            <SkeletonLoader />
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    if (videos.length === 0) {
        return <p className="py-12 text-center text-gray-500">{emptyMessage}</p>
    }

    return (
        <div className="space-y-6 py-6">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{pageTitle}</h1>
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_27em]">
                <div className="min-w-0 space-y-6">
                    {filteredVideos.length > 0 ? filteredVideos.map((video) => (
                        <div
                            key={video._id}
                            onClick={() => navigate(`/watch/${video._id}`)}
                            className="flex cursor-pointer items-start gap-3 rounded-xl p-2 transition-colors hover:bg-gray-100 sm:gap-4"
                        >
                            <img
                                src={video.thumbnail}
                                alt={`${video.title} thumbnail`}
                                className="aspect-video shrink-0 rounded-lg object-cover sm:w-60"
                            />
                            <div className="min-w-0 flex-1">
                                <p className="line-clamp-2 font-semibold leading-snug">{video.title}</p>
                                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                                    <Link
                                        to={`/${video.owner.username}`}
                                        onClick={(event) => event.stopPropagation()}
                                        className="hover:text-gray-700"
                                    >
                                        {video.owner.username}
                                    </Link>
                                    <span>{formatCount(video.owner.subscribersCount)} subscribers</span>
                                </div>
                            </div>
                            <div onClick={(event) => event.stopPropagation()}>
                                <ThreeDotMenu itemId={video._id} items={menuItems(video)} />
                            </div>
                        </div>
                    )) : (
                        <p className="py-8 text-center text-gray-500">
                            No videos match "{query}".
                        </p>
                    )}
                </div>

                <aside className="h-fit px-8">
                    <div className='max-w-80 space-y-4 mr-10'>
                        <label className="flex items-center gap-3 border-b-1 px-3 py-2 text-gray-500 focus-within:border-gray-400">
                            <Search size={18} aria-hidden="true" />
                            <input
                                type="search"
                                placeholder="Search watch history"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                className="min-w-0 w-full flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
                            />
                        </label>
                        <button
                            type="button"
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-gray-100"
                        >
                            <Trash size={18} aria-hidden="true" />
                            Clear all watch history
                        </button>
                        <button
                            type="button"
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-gray-100"
                        >
                            <Pause size={18} aria-hidden="true" />
                            Pause watch history
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    )
}
