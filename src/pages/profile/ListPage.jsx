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
        fallbackErrorMessage = 'Unable to load content.', } = section
    const { user } = useAuthStore()
    const navigate = useNavigate()
    const videos = Array.isArray(feed)
        ? feed.map((item) => item?.video || item).filter(Boolean)
        : []

    if (error) {
        return <div role="alert">{error.message || fallbackErrorMessage}</div>
    }

    if (loading) {
        return (
            <div className='gap-8'>
                <div className='w-[30%]'>
                    <SkeletonLoader className="h-[70vh] w-full" />
                </div>
                <div className="w-[70%] space-y-4 h-50">
                    {Array.from({ length: 4 }).map((_, index) => <SkeletonLoader key={index} direct="row" />)}
                </div>
            </div>
        )
    }

    if (!section) return null;

    if (videos.length === 0) return (
        <p className='text-center'>{emptyMessage}</p>
    )

    return (
        <div className="flex space-x-20 mt-6">
            <div className='w-[35%] max-h-[85vh] p-5 space-y-6 rounded-2xl bg-black/70'>
                <img src={videos[0].thumbnail} alt="" className='h-32 md:h-38 w-full rounded-2xl' />
                <h3 className='text-3xl font-medium text-white tracking-tight'>{pageTitle}</h3>
                <div className="space-y-4">
                    <div>
                        <p className='text-white'>{user?.fullName}</p>
                        <p className='text-gray-300'>{videos.length} videos</p>
                    </div>
                    <div className='flex gap-4'>
                        <button className='p-2.5 rounded-full bg-white/50'><ArrowDownToLine size={20} /></button>
                        <button className='p-2.5 rounded-full bg-white/50'><ThreeDotMenu pageMenuItems={pageMenuItems} /></button>
                    </div>
                    <div className='grid grid-cols-2 gap-2 font-medium'>
                        <button type='button' className='h-9 w-full bg-white rounded-full bg-white text-black'>Play all</button>
                        <button type='button' className='h-9 w-full bg-white/20 text-gray-200 rounded-full'>Shuffle</button>
                    </div>
                </div>
            </div>
            <div className='w-[65%]'>
                <div className="flex flex-col gap-4">
                    {
                        videos.map((video) => (
                            <div
                                key={video._id}
                                onClick={() => navigate(`/watch/${video._id}`)}
                                className="flex gap-4"
                            >
                                <div className="h-32 md:h-38 w-60 cursor-pointer">
                                    <img src={video.thumbnail} className="h-full w-full rounded-md" />
                                </div>
                                <div className="flex-1 space-x-4">
                                    <p className="flex-a max-h-10 leading-tight font-semibold overflow-hidden">{video.title}</p>
                                    <div className='text-gray-500 text-sm'>
                                        <Link to={`/${video.owner.username}`} onClick={(event) => event.stopPropagation()}>
                                            <p className="text-gray-500 text-sm hover:text-gray-700">{video.owner.username}</p>
                                        </Link>
                                        <p className="flex space-x-2 text-gray-500 text-sm">
                                            <span>{formatActionTime(video.createdAt)}</span>
                                            <span>{formatCount(video.owner.subscribersCount)}</span>
                                        </p>
                                    </div>
                                </div>
                                <ThreeDotMenu itemId={video._id} items={menuItems(video)} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
};
