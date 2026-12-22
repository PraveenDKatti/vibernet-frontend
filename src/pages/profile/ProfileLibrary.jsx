
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import SkeletonLoader from '../../components/common/SkeletonLoader'
import { createSearchParams, useNavigate } from 'react-router-dom'

function ProfileLibrary({ library }) {

    const navigate = useNavigate()

    const { playlists, content } = library

    const { loading, error, fallbackErrorMessage } = content

    const handleNavigation = (playlist) => {
        const searchString = `?${createSearchParams({
            list: playlist.slug
        })}`

        navigate({
            pathname: 'playlist',
            search: searchString
        })
    }

    // Custom playlist collection is loading
    if (loading) {
        return (
            <section className="space-y-4 py-6">
                <h3 className="text-3xl font-medium tracking-tight">
                    Library
                </h3>

                <div className="grid grid-cols-3 gap-4">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="h-48">
                            <SkeletonLoader direct="column" />
                        </div>
                    ))}
                </div>
            </section>
        )
    }

    // Custom playlist collection failed
    if (error) {
        return (
            <p role="alert" className="py-6 text-red-500">
                {error.message || fallbackErrorMessage}
            </p>
        )
    }

    return (
        <div className="space-y-4 py-6">
            <h3 className="text-3xl font-medium tracking-tight">
                Library
            </h3>

            <div className="grid grid-cols-3 gap-4">
                {playlists.map(playlist => {

                    // Individual playlist state
                    const isLoading = playlist.content.loading
                    const hasError = playlist.content.error

                    if (isLoading) {
                        return (
                            <div key={playlist.slug} className="h-48">
                                <SkeletonLoader direct="column" />
                            </div>
                        )
                    }

                    if (hasError) {
                        return (
                            <div
                                key={playlist.slug}
                                role="alert"
                                className="py-6 text-red-500"
                            >
                                {playlist.content.error.message ||
                                    playlist.fallbackErrorMessage}
                            </div>
                        )
                    }

                    return (
                        <div
                            key={playlist.slug}
                            className="w-[min(17rem,100cqw)] shrink-0 space-y-2"
                        >
                            <div
                                onClick={() => handleNavigation(playlist)}
                                className="relative mb-6 flex aspect-video w-full justify-center cursor-pointer"
                            >
                                <div className="w-[85%] h-[90%] absolute top-0 bg-black/30 rounded-xl" />

                                <div className="w-[90%] h-[90%] absolute top-1.5 bg-gray-800/50 rounded-xl" />

                                <img
                                    src={playlist.videos?.[0]?.thumbnail}
                                    alt=""
                                    className="w-full absolute top-3 h-full rounded-xl object-cover"
                                />
                            </div>

                            <div className="flex space-x-4">
                                <div className="flex-1">
                                    <p className="font-medium capitalize">
                                        {playlist.name}
                                    </p>

                                    <p className="text-gray-500">
                                        {playlist.visibility || 'private'} playlist
                                    </p>

                                    <p
                                        onClick={() => handleNavigation(playlist)}
                                        className="max-w-30 text-gray-500 hover:text-black cursor-pointer text-sm"
                                    >
                                        View Playlist
                                    </p>
                                </div>

                                <ThreeDotMenu
                                    itemId={playlist._id}
                                    options={playlist.actions.libraryOptions?.(playlist) ?? []}
                                />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default ProfileLibrary
