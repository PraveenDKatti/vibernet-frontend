import { ChevronLeft, ChevronRight } from 'lucide-react'
import { createSearchParams, Link, useNavigate } from 'react-router-dom'
import { formatActionTime } from '../../utils/formatActionTime'
import { formatCount } from '../../utils/formatCount'
import ThreeDotMenu from '../ui/ThreeDotMenu'
import { useEffect, useRef, useState } from 'react'

export default function ProfileVideoFeed({ section }) {

    const listWindow = useRef(null)
    const feedTrack = useRef(null)
    const [canScrollPrev, setCanScrollPrev] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(false)
    const navigate = useNavigate()
    const { error, loading, feed, title, subtitle, menuItems, pageRoute, searchParams,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = section

    const updateScrollButtons = () => {
        const viewport = listWindow.current
        if (!viewport) return

        setCanScrollPrev(viewport.scrollLeft > 1)
        setCanScrollNext(viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1)
    }

    const slideList = (direction) => {
        const viewport = listWindow.current
        const track = feedTrack.current
        const firstCard = track?.firstElementChild
        if (!viewport || !track || !firstCard) return

        const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
        viewport.scrollBy({
            left: direction * (firstCard.getBoundingClientRect().width + gap),
            behavior: 'smooth',
        })
    }

    useEffect(() => {
        const viewport = listWindow.current
        const track = feedTrack.current
        if (!viewport || !track) return

        updateScrollButtons()
        const resizeObserver = new ResizeObserver(updateScrollButtons)
        resizeObserver.observe(viewport)
        resizeObserver.observe(track)

        return () => resizeObserver.disconnect()
    }, [feed])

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
        <div className="relative space-y-4 min-h-30">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">{title}</p>
                    <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button
                        onClick={() => handleNavigation(pageRoute, searchParams)}
                        className="w-20 hover:bg-gray-200/50 rounded-full border border-gray-200">
                        View all
                    </button>
                    <button
                        type="button"
                        onClick={() => slideList(-1)}
                        disabled={!canScrollPrev}
                        className="flex justify-center items-center hover:bg-gray-200 rounded-full border-1 border-gray-300 h-10 w-10 disabled:opacity-40 disabled:cursor-not-allowed">
                        <ChevronLeft size={25} strokeWidth={1.5} />
                    </button>
                    <button
                        type="button"
                        onClick={() => slideList(1)}
                        disabled={!canScrollNext}
                        className="flex justify-center items-center hover:bg-gray-200 rounded-full border-1 border-gray-300 h-10 w-10 disabled:opacity-40 disabled:cursor-not-allowed">
                        <ChevronRight size={25} strokeWidth={1.5} />
                    </button>
                </div>
            </div>
            <p className="py-8 text-center text-gray-500">
                {emptyMessage}
            </p>
        </div>
    )

    const handleNavigation = (pageRoute, searchParams = "") => {
        const searchString = `?${createSearchParams(searchParams)}`
        navigate({ pathname: pageRoute, search: searchString })
    }

    return (
        <div className="relative space-y-4 min-h-75">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">{title}</p>
                    <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button
                        onClick={() => handleNavigation(pageRoute, searchParams)}
                        className="w-20 hover:bg-gray-200/50 rounded-full border border-gray-200">
                        View all
                    </button>
                    <button
                        type="button"
                        onClick={() => slideList(-1)}
                        disabled={!canScrollPrev}
                        className="flex justify-center items-center hover:bg-gray-200 rounded-full border-1 border-gray-300 h-10 w-10 disabled:opacity-40 disabled:cursor-not-allowed">
                        <ChevronLeft size={25} strokeWidth={1.5} />
                    </button>
                    <button
                        type="button"
                        onClick={() => slideList(1)}
                        disabled={!canScrollNext}
                        className="flex justify-center items-center hover:bg-gray-200 rounded-full border-1 border-gray-300 h-10 w-10 disabled:opacity-40 disabled:cursor-not-allowed">
                        <ChevronRight size={25} strokeWidth={1.5} />
                    </button>
                </div>
            </div>
            <div
                ref={listWindow}
                onScroll={updateScrollButtons}
                className="w-full @container overflow-x-hidden"
            >
                <div ref={feedTrack} className="flex w-max flex-row gap-x-4">
                    {
                        title === "PlayLists" ?
                            feed.map((playlist) => (
                                <div key={playlist._id} className="w-[min(17rem,100cqw)] shrink-0 space-y-2">
                                    <div className="relative mb-6 flex aspect-video w-full justify-center cursor-pointer">
                                        <div className="w-[85%] h-[90%] absolute top-0 bg-black/30 rounded-xl" ></div>
                                        <div className="w-[90%] h-[90%] absolute top-1.5 bg-gray-800/50 rounded-xl" ></div>
                                        <img src={playlist.videos[0].thumbnail} alt="" className="w-full absolute top-3 h-full rounded-xl object-cover" />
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
                                    className="w-[min(17rem,100cqw)] shrink-0 space-y-2"
                                >
                                    <div className="aspect-video w-full cursor-pointer">
                                        <img src={video.thumbnail} className="w-full h-full rounded-xl object-cover" />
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
        </div>
    )
}
