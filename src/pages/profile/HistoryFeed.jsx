import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import VideoCard from '../../components/common/VideoCard'
import { useNavigate } from 'react-router-dom'

export default function HistoryFeed({ watchHistory }) {

    const listWindow = useRef(null)
    const feedTrack = useRef(null)
    const [canScrollPrev, setCanScrollPrev] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(false)

    const navigate = useNavigate()

    const { error, loading, feed, videoOptions,
        emptyMessage = 'Nothing here yet.',
        fallbackErrorMessage = 'Unable to load content.', } = watchHistory
        
    const historyFeed = watchHistory.feed.map(item => item.video)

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

    const TitleHead = () => {
        return (
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">History</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button
                        onClick={() => navigate('history')}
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
        )
    }

    if (feed.length === 0) return (
        <div className="relative space-y-4 min-h-30">
            <TitleHead />
            <p className="py-8 text-center text-gray-500">
                {emptyMessage}
            </p>
        </div>
    )

    return (
        <div className="relative min-h-75">
            <TitleHead />
            <div
                ref={listWindow}
                onScroll={updateScrollButtons}
                className="w-full @container overflow-hidden py-4"
            >
                <div ref={feedTrack} className="flex gap-x-4">
                    {
                        historyFeed.map((video) => (
                            <div key={video._id} className='w-[calc((100cqw-3rem)/4)] shrink-0'>
                                <VideoCard
                                    video={video}
                                    avatar={false}
                                    thumbnailClassName="w-full"
                                    options={videoOptions(video)}
                                />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
