import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import SkeletonLoader from '../../components/common/SkeletonLoader'
import usePlaylists from '../../hooks/profile/usePlaylists'
import ListPage from '../../pages/profile/ListPage'
import { useSearchParams } from 'react-router-dom'
import useWatchLater from '../../hooks/profile/useWatchLater'
import useLikedVideos from '../../hooks/profile/useLikedVideos'

export default function PlayList() {

    const [searchParams] = useSearchParams()
    const list = searchParams.get("list")

    if (list === "watch-list") { return <WatchList /> }
    if (list === "liked-list") { return <LikedList /> }

    return <AllPlaylists />
}

function WatchList() {
    let data = useWatchLater()
    data.feed = data.feed.filter(Boolean)
    return <ListPage section={data} />
}

function LikedList() {
    let data = useLikedVideos()
    data.feed = data.feed.filter(Boolean)
    return <ListPage section={data} />
}

function AllPlaylists() {

    const playlists = usePlaylists()

    let { error, loading, feed, menuItems, pageTitle,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = playlists

    feed = feed.filter(Boolean)
    if (error) {
        return <div>Something went wrong</div>
    }

    if (loading && playlists.length > 0) {
        return (
            <div className="grid grid-cols-4 gap-4 h-50">
                {Array.from({ length: 4 }).map((_, index) => <SkeletonLoader key={index} />)}
            </div>
        )
    }

    if (!playlists) return null;

    if (playlists.length === 0) return (
        <p className='text-center'>{emptyMessage} || {fallbackErrorMessage}</p>
    )

    return (
        <div className="space-y-4">
            <div className="space-y-4">
                <h3 className='text-3xl'>{pageTitle}</h3>
            </div>
            <div className="grid grid-cols-4 gap-4">
                {feed.map((playlist) => {
                    return (
                        <div key={playlist._id} className="space-y-2">
                            <div className="h-38 rounded-md">
                                <img src={playlist.videos[0].thumbnail} alt="" />
                            </div>
                            <div className="flex space-x-4">
                                <div className="flex-1">
                                    <p className='font-medium'>{playlist.name}</p>
                                    <p className="text-gray-500">{playlist.visibility} playlist</p>
                                </div>
                                <ThreeDotMenu itemId={playlist._id} menuItems={menuItems(playlist)} />
                            </div>
                        </div>
                    )
                }
                )}
            </div>
        </div>
    )
}