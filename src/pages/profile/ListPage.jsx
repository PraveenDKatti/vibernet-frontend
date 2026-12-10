import { ArrowDownToLine } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import SkeletonLoader from '../../components/common/SkeletonLoader';
import useAuthStore from '../../store/authStore'
import { formatActionTime } from '../../utils/formatActionTime'
import { formatCount } from '../../utils/formatCount'

export default function ListPage({ section }) {

    const { error, loading, feed = [], menuItems, title: pageTitle, pageMenuItems,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = section ?? {}
    const { user } = useAuthStore()
    const navigate = useNavigate()
    const videos = Array.isArray(feed)
        ? feed.map((item) => item?.video || item).filter(Boolean)
        : []

    if (error) {
        return (
            <div role="alert" className="py-8 text-center font-medium text-red-600">
                {error.message || fallbackErrorMessage}
            </div>
        )
    }

    if (loading) {
        return (
            <div className="flex flex-col gap-6 py-6 lg:flex-row">
                <div className="h-96 shrink-0 lg:w-80 xl:w-96">
                    <SkeletonLoader direct="column" />
                </div>
                <div className="min-w-0 flex-1 space-y-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="h-32">
                            <SkeletonLoader direct="row" />
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    if (!section) return null

    if (videos.length === 0) return (
        <p className="py-12 text-center text-gray-500">{emptyMessage}</p>
    )

    return (
        <div className="flex flex-col gap-6 py-6 lg:flex-row lg:items-start lg:gap-8">
            <aside className="h-fit w-full shrink-0 space-y-5 rounded-2xl bg-gray-900 p-5 sm:p-6 lg:w-80 xl:w-96">
                <img
                    src={videos[0].thumbnail}
                    alt={`${pageTitle} thumbnail`}
                    className="aspect-video w-full rounded-xl object-cover"
                />
                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{pageTitle}</h1>
                <div className="space-y-4">
                    <div>
                        <p className='text-white'>{user?.fullName}</p>
                        <p className="text-sm text-gray-300">{videos.length} videos</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            aria-label="Download list"
                            className="rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-white/25"
                        >
                            <ArrowDownToLine size={20} />
                        </button>
                        <div className="rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-white/25">
                            <ThreeDotMenu pageMenuItems={pageMenuItems} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 font-medium">
                        <button type="button" className="h-10 w-full rounded-full bg-white text-black transition-colors hover:bg-gray-200">
                            Play all
                        </button>
                        <button type="button" className="h-10 w-full rounded-full bg-white/15 text-gray-100 transition-colors hover:bg-white/25">
                            Shuffle
                        </button>
                    </div>
                </div>
            </aside>
            <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-3">
                    {
                        videos.map((video) => (
                            <div
                                key={video._id}
                                onClick={() => navigate(`/watch/${video._id}`)}
                                className="flex cursor-pointer items-start gap-3 rounded-xl p-2 transition-colors hover:bg-gray-100 sm:gap-4"
                            >
                                <img
                                    src={video.thumbnail}
                                    alt={`${video.title} thumbnail`}
                                    className="aspect-video w-36 shrink-0 rounded-lg object-cover sm:w-48 lg:w-56"
                                />
                                <div className="min-w-0 flex-1 space-y-1">
                                    <p className="line-clamp-2 font-semibold leading-snug">{video.title}</p>
                                    <div className="text-sm text-gray-500">
                                        <Link
                                            to={`/${video.owner.username}`}
                                            onClick={(event) => event.stopPropagation()}
                                            className="hover:text-gray-700"
                                        >
                                            {video.owner.username}
                                        </Link>
                                        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                                            <span>{formatActionTime(video.createdAt)}</span>
                                            <span>{formatCount(video.owner.subscribersCount)} subscribers</span>
                                        </p>
                                    </div>
                                </div>
                                <div onClick={(event) => event.stopPropagation()}>
                                    <ThreeDotMenu itemId={video._id} items={menuItems(video)} />
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
};
