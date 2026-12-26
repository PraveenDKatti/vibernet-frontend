
import { ArrowDownToLine } from 'lucide-react'
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import VideoCard from '../../components/common/VideoCard'
import SkeletonLoader from '../../components/common/SkeletonLoader'
import useAuthStore from '../../store/authStore'
import usePlaylists from '../../hooks/profile/usePlaylists'
import { useSearchParams, Link } from 'react-router-dom'

export default function PlayList() {

    const [searchParams] = useSearchParams()
    const list = searchParams.get('list')

    const { playlists, content: collectionContent } = usePlaylists()

    const { user } = useAuthStore()

    const playlist = playlists.find(item => item.slug === list)

    // Custom playlist collection is still loading.
    // We don't know yet whether the requested playlist exists.
    if (!playlist && collectionContent.loading) {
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

    // Custom playlist collection failed.
    if (!playlist && collectionContent.error) {
        return (
            <div role="alert" className="py-8 text-center font-medium text-red-600">
                {collectionContent.error.message ||
                    collectionContent.fallbackErrorMessage}
            </div>
        )
    }

    // Requested playlist doesn't exist.
    if (!playlist) return null

    const {
        name,
        videos: feed,
        content,
        actions,
        emptyMessage,
        fallbackErrorMessage
    } = playlist

    // Individual playlist loading.
    if (content?.loading) {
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

    // Individual playlist error.
    if (content?.error) {
        return (
            <div role="alert" className="py-8 text-center font-medium text-red-600">
                {content.error.message || fallbackErrorMessage}
            </div>
        )
    }

    const videos = Array.isArray(feed)
        ? feed.map(item => item?.video || item).filter(Boolean)
        : []

    if (videos.length === 0) {
        return (
            <p className="py-12 text-center text-gray-500">
                {emptyMessage}
            </p>
        )
    }

    return (
        <div className="flex flex-col gap-6 py-6 lg:flex-row lg:items-start lg:gap-8">

            <aside className="h-fit w-full shrink-0 space-y-5 rounded-2xl bg-gray-900 p-5 sm:p-6 lg:w-80 xl:w-96">

                <img
                    src={videos[0].thumbnail}
                    alt={`${name} thumbnail`}
                    className="aspect-video w-full rounded-xl object-cover"
                />

                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {name}
                </h1>

                <div className="space-y-4">

                    <div>
                        {user && (
                            <Link
                                to={`/@${user.username}`}
                                onClick={e => e.stopPropagation()}
                            >
                                <p className="text-white">
                                    {user.fullName}
                                </p>
                            </Link>
                        )}

                        <p className="text-sm text-gray-300">
                            {videos.length} videos
                        </p>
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
                            <ThreeDotMenu
                                options={actions.pageMenuItems?.(playlist) ?? []}
                            />
                        </div>

                    </div>

                    <div className="grid grid-cols-2 gap-2 font-medium">

                        <button
                            type="button"
                            className="h-10 w-full rounded-full bg-white text-black transition-colors hover:bg-gray-200"
                        >
                            Play all
                        </button>

                        <button
                            type="button"
                            className="h-10 w-full rounded-full bg-white/15 text-gray-100 transition-colors hover:bg-white/25"
                        >
                            Shuffle
                        </button>

                    </div>
                </div>
            </aside>

            <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-3">

                    {videos.map(video => (
                        <VideoCard
                            key={video._id}
                            video={video}
                            avatar={false}
                            split={true}
                            thumbnailClassName="w-1/3"
                            detailsClassName="w-2/3"
                            options={actions.videoOptions?.(playlist, video) ?? []}
                        />
                    ))}

                </div>
            </div>

        </div>
    )
}
