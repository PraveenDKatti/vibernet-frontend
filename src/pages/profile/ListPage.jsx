import ThreeDotMenu from '../../components/ui/ThreeDotMenu'
import SkeletonLoader from '../../components/common/SkeletonLoader';

export default function ListPage({ section }) {

    const { error, loading, feed, menuItems, pageTitle, pageMenuItems,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = section

    console.log(section)

    if (error) {
        return <div>Something went wrong</div>
    }

    if (loading && section.length > 0) {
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

    if (section.length === 0) return (
        <p className='text-center'>{emptyMessage} || {fallbackErrorMessage}</p>
    )

    return (
        <div className="flex space-x-20">
            <div className='w-[30%] p-5 space-y-8 rounded-2xl'>
                <img src={feed[0].thumbnail} alt="" className='h-32 md:h-38 w-full rounded-2xl' />
                <h3 className='text-3xl'>{pageTitle}</h3>
                <div className="space-y-4">
                    <p className='text-white'>{user.fullName}</p>
                    <p className='text-gray-300'>{feed.length} videos</p>
                    <div className='flex gap-4'>
                        <ArrowDownToLine size={20} />
                        <ThreeDotMenu pageMenuItems={pageMenuItems} />
                    </div>
                    <div>
                        <button type='button' className='h-9 bg-white rounded-full'>Play all</button>
                        <button type='button' className='h-9 bg-white/20 text-gray-200 rounded-full'>Shuffle</button>
                    </div>
                </div>
            </div>
            <div className='w-[70%]'>
                <div className="flex flex-cols gap-4">
                    {
                        feed.map((video) => (
                            <div
                                key={video._id}
                                onClick={() => navigate(`/watch/${video._id}`)}
                                className="flex gap-4"
                            >
                                <div className="h-32 md:h-38 cursor-pointer">
                                    <img src={video.thumbnail} className="h-full rounded-md" />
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
