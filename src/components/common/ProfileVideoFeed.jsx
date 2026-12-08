import { CircleChevronLeft, CircleChevronRight } from 'lucide-react'
import { createSearchParams, Link, useNavigate } from 'react-router-dom'
import { formatActionTime } from '../../utils/formatActionTime'
import { formatCount } from '../../utils/formatCount'
import ThreeDotMenu from '../ui/ThreeDotMenu'

export default function ProfileVideoFeed({ section }) {

    const navigate = useNavigate()
    const { error, loading, feed, title, subtitle, menuItems, pageRoute, searchParams,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = section

    if (error) {
        const message = error?.message || fallbackErrorMessage
        return (
            <div role="alert" className="py-8 text-center font-medium">
                {message}
            </div>
        );
    }

    const hasFeed = Boolean(feed && feed.length > 0)

    if (loading && hasFeed) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <SkeletonLoader key={i} />
                ))}
            </div>
        )
    }

    if (!feed) {
        return null;
    }

    if (feed.length === 0) return (
        <p className="py-8 text-center text-gray-500">
            {emptyMessage}
        </p>
    )

    const handleNavigation = (pageRoute, searchParams="")=>{
        const searchString = `?${createSearchParams(searchParams)}`
        navigate({pathname:pageRoute, search: searchString})
    }

    return (
        <div className="space-y-4 min-h-40">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">{title}</p>
                    <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button
                        onClick={()=>handleNavigation(pageRoute, searchParams)}
                        className="w-20 rounded-full border border-gray-200">
                        View all
                    </button>
                    <CircleChevronLeft size={40} strokeWidth={0.6} className="text-gray-300" />
                    <CircleChevronRight size={40} strokeWidth={0.6} className="text-gray-300" />
                </div>
            </div>
            <div className="flex grid-cols-4 gap-4">
                {
                    title === "PlayList" ?
                        feed.map((playlist) => (
                            <div key={playlist._id} className="space-y-2">
                                <div className="h-38 relative mb-6 flex justify-center cursor-pointer">
                                    <div className="w-[85%] h-[90%] absolute top-0 bg-black/30 rounded-xl" ></div>
                                    <div className="w-[90%] h-[90%] absolute top-1.5 bg-gray-800/50 rounded-xl" ></div>
                                    <img src={playlist.videos[0].thumbnail} alt="" className="w-full absolute top-3 h-full rounded-xl" />
                                </div>
                                <div className="flex space-x-4">
                                    <div className="flex-1">
                                        <p className='font-medium'>{playlist.name}</p>
                                        <p className="text-gray-500">{playlist.visibility} playlist</p>
                                    </div>
                                    <ThreeDotMenu itemId={playlist._id} items={menuItems(playlist)} />
                                </div>
                            </div>
                        )
                        )
                        :
                        feed.map((video) => (
                            <div
                                key={video._id}
                                onClick={() => navigate(`/watch/${video._id}`)}
                                className="space-y-2"
                            >
                                <div className="h-38 cursor-pointer">
                                    <img src={video.thumbnail} className="w-full h-full rounded-xl" />
                                </div>
                                <div className="flex space-x-4">
                                    <Link to={`/${video.owner.username}`} onClick={(event) => event.stopPropagation()}>
                                        <img src={video.owner.avatar} className="w-10 h-10 rounded-full" />
                                    </Link>
                                    <div className="flex-1">
                                        <p className="max-h-10 leading-tight font-semibold overflow-hidden">{video.title}</p>
                                        <Link to={`/${video.owner.username}`} onClick={(event) => event.stopPropagation()}>
                                            <p className="text-gray-500 text-sm hover:text-gray-700">{video.owner.username}</p>
                                        </Link>
                                        <p className="flex space-x-2 text-gray-500 text-sm">
                                            <span>{formatCount(video.views)}</span>
                                            <span className="text-zinc-700">•</span>
                                            <span>{formatActionTime(video.createdAt)}</span>
                                        </p>
                                    </div>
                                    <ThreeDotMenu itemId={video._id} items={menuItems(video)} />
                                </div>
                            </div>
                        )
                        )
                }
            </div>
        </div>
    )
}
