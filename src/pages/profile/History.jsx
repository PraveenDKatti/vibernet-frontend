import { Pause, Search, Trash } from 'lucide-react'
import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import SkeletonLoader from "../../components/common/SkeletonLoader";
import useWatchHistory from "../../hooks/profile/useWatchHistory";
import { formatCount } from '../../utils/formatCount';
import { Link } from 'react-router-dom';

export default function History() {
    const watchHistory = useWatchHistory()
    watchHistory.feed = watchHistory.feed.map(item => item.video).slice(0, 8).filter(Boolean)

    const { error, loading, feed, menuItems, pageTitle,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = watchHistory


    if (error) {
        return <div>Something went wrong</div>
    }

    if (loading && watchHistory.length > 0) {
        return (
            <div className="grid grid-cols-4 gap-4 h-50">
                {Array.from({ length: 4 }).map((_, index) => <SkeletonLoader key={index} />)}
            </div>
        )
    }

    if (!watchHistory) return null;

    if (watchHistory.length === 0) return (
        <p className='text-center'>{emptyMessage} || {fallbackErrorMessage}</p>
    )

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <h3 className='text-4xl font-medium tracking-tight'> {pageTitle} </h3>
            </div>
            <div className='grid grid-cols-8 gap-y-4 gap-x-20'>
                <div className='col-span-5'>
                    <div className="flex flex-col gap-4">
                        {
                            feed.map((video) => (
                                <div
                                    key={video._id}
                                    onClick={() => navigate(`/watch/${video._id}`)}
                                    className="flex gap-4"
                                >
                                    {console.log(video)}
                                    <div className="h-32 md:h-38 cursor-pointer">
                                        <img src={video.thumbnail} className="h-35 w-60 rounded-md" />
                                    </div>
                                    <div className="flex-1 space-x-4">
                                        <p className="max-h-10 leading-tight font-semibold overflow-hidden">{video.title}</p>
                                        <div className='flex gap-4 text-gray-500 text-sm'>
                                            <Link to={`/${video.owner.username}`} onClick={(event) => event.stopPropagation()}>
                                                <p className="text-gray-500 text-sm hover:text-gray-700">{video.owner.username}</p>
                                            </Link>
                                            <p className="flex space-x-2 text-gray-500 text-sm">{formatCount(video.owner.subscribersCount)}</p>
                                        </div>
                                    </div>
                                    <ThreeDotMenu itemId={video._id} items={menuItems(video)} />
                                </div>
                            ))
                        }
                    </div>
                </div>
                <div className='col-span-2 max-h-[70vh]'>
                    <div className="flex flex-col gap-4 font-medium">
                        <div className='flex gap-4 border-b-1 pb-2'>
                            <Search size={20} />
                            <input type="text" placeholder='Search watch history' />
                        </div>
                        <div className='flex gap-4'>
                            <Trash size={20} />
                            <button type='button'>Clear all watch history</button>
                        </div>
                        <div className='flex gap-4'>
                            <Pause size={20} />
                            <button type='button'>Pause watch history</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};
