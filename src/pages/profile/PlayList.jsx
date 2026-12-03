import { CircleChevronLeft, CircleChevronRight } from 'lucide-react'
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import SkeletonLoader from '../../components/common/SkeletonLoader'
import usePlaylists from '../../hooks/profile/usePlaylists'

export default function PlayList() {

    const playlists = usePlaylists()

    const { error, loading, feed, title, subtitle, menuItems,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = playlists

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
        <div className="space-y-4 minh-40">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">{title}</p>
                    <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button className="w-20 rounded-full border border-gray-200">
                        View all
                    </button>
                    <CircleChevronLeft size={40} strokeWidth={0.6} className="text-gray-300" />
                    <CircleChevronRight size={40} strokeWidth={0.6} className="text-gray-300" />
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
                {feed.map((p) => {
                    console.log(p)
                    return (
                    <div key={p._id} className="space-y-2">
                        <div className="h-38 rounded-md">
                            <img src={p.videos[0].thumbnail} alt="" />
                        </div>
                        <div className="flex space-x-4">
                            <div className="flex-1">
                                <p className='font-medium'>{p.name}</p>
                                <p className="text-gray-500">{p.visibility} playlist</p>
                            </div>
                            <ThreeDotMenu menuItems={menuItems}  />
                        </div>
                    </div>
                )}
            )}
            </div>
        </div>
    )
}