import { CircleChevronLeft, CircleChevronRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { formatActionTime } from '../../utils/formatActionTime'
import { formatCount } from '../../utils/formatCount'
import ThreeDotMenu from '../ui/ThreeDotMenu'

export default function ProfileVideoFeed({ title, subtitle, items, menuItems, emptyMessage }) {
    const navigate = useNavigate()

    return (
        <div className="space-y-4 min-h-40">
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

            {items.length === 0 ? (
                <p className="text-center">{emptyMessage}</p>
            ) : (
                <div className="grid grid-cols-4 gap-4">
                    {items.slice(0, 4).map((video) => (
                        <div
                            key={video._id}
                            onClick={() => navigate(`/watch/${video._id}`)}
                            className="space-y-2"
                        >
                            <div className="h-38 cursor-pointer">
                                <img src={video.thumbnail} className="w-full h-full rounded-md" />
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
                                <ThreeDotMenu videoId={video._id} items={menuItems(video)} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
