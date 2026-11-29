import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getAllVideos } from '../api/video.api'
import { formatActionTime } from "../utils/formatActionTime"
import { formatDuration } from '../utils/formatDuration'
import { formatCount } from '../utils/formatCount'
import { getVideoShareUrl } from '../utils/getVideoShareUrl'
import SkeletonLoader from '../components/common/SkeletonLoader'
import ThreeDotMenu from '../components/ui/ThreeDotMenu'
import useAuthStore from '../store/authStore'

const Home = () => {
  const [homeFeed, setHomeFeed] = useState([]) //videos for home feed.
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const [nextCursor, setNextCursor] = useState(null)
  const [skeletonCount, setSkeletonCount] = useState(6)
  const [activeCard, setActiveCard] = useState(null)

  const containerRef = useRef(null)
  const observerRef = useRef(null)
  const { isAuthenticated } = useAuthStore()

  const fetchVideos = useCallback(async (cursor) => {
    if (loading || !hasMore) return
    setLoading(true)
    let params = ""
    if (cursor && cursor.lastId && cursor.lastDate) {
      params = { lastId: cursor.lastId, lastDate: cursor.lastDate }
    }
    try {
      const response = await getAllVideos(params);
      const { data, hasMore: moreAvailable, nextCursor: newCursor } = response;
      setHomeFeed((prevFeed) => [...prevFeed, ...data.docs])
      setHasMore(moreAvailable)
      setNextCursor(newCursor)
    } catch (err) {
      setError(err.message || 'failed to fetch feed')
    } finally {
      setLoading(false)
    }
  }, [loading, hasMore])

  const lastVideoElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          fetchVideos(nextCursor);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore, nextCursor, fetchVideos]
  );

  useEffect(() => {
    fetchVideos(null)
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const containerWidth = entry.contentRect.width
        const skeletonMinWidth = 280

        const columns = Math.floor(containerWidth / skeletonMinWidth) || 1
        const rows = 2
        const totalSkeletons = columns * rows
        setSkeletonCount(totalSkeletons)
      }
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const navigate = useNavigate()

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-2 min-h-screen">
      {homeFeed.map((video, index) => {
        const videoId = video._id
        const duration = formatDuration(video.duration)
        const viewsCount = formatCount(video.views)
        const isLastElement = nextCursor && videoId === nextCursor.lastId
        
        const shareLink = getVideoShareUrl(
          `/watch/${encodeURIComponent(videoId)}`,
          window.location.origin
        )

        return (
          <div ref={isLastElement ? lastVideoElementRef : null} key={`${videoId}-${index}`} className={`h-[max-content] hover:bg-blue-50 rounded-2xl space-y-3 cursor-pointer ${activeCard == videoId ? 'z-50':'z-10'}`} onClick={() => navigate(`/watch/${videoId}`)}>
            <div className="relative h-52">
              <img src={video.thumbnail} className='h-full w-full rounded-xl' />
              <div
                className='absolute bg-black/60 text-white font-medium right-2 bottom-2 px-1 py-0.5 text-xs rounded-md'
              >{duration}
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex flex-1 space-x-3">
                <Link to={`/${video.owner.username}`} className='z-50 shrink-0' onClick={(e) => e.stopPropagation()}>
                  <img src={video.owner.avatar} alt={video.owner.username} className='rounded-full w-10 h-10 object-cover hover:opacity-85 transition' />
                </Link>
                <div>
                  <p className="font-medium">{video.title}</p>
                  <Link to={`/${video.owner.username}`} className="z-50 text-sm text-gray-500 hover:text-gray-800" onClick={(e) => e.stopPropagation()}>{video.owner.username}</Link>
                  <div className='flex space-x-2 text-gray-500 text-sm'>
                    <span>{viewsCount}</span>
                    <span className="text-zinc-700">•</span>
                    <span>{formatActionTime(video.createdAt)}</span>
                  </div>
                </div>
              </div>
              {isAuthenticated ?
              <ThreeDotMenu
                onToggleMenu={(isOpen)=>setActiveCard(isOpen ? videoId : null)}
                videoId={videoId}
                items={[
                  { title: 'Save to playlist', icon: 'saveToPlaylist', },
                  { title: 'Save to watch later', icon: 'watchLater',  },
                  { title: 'Share', icon: 'share', link: shareLink },
                  { title: 'Download', icon: 'download'}
                ]} />
                :
                <ThreeDotMenu
                onToggleMenu={(isOpen)=>setActiveCard(isOpen ? videoId : null)}
                videoId={videoId}
                items={[
                  { title: 'Save to playlist', icon: 'saveToPlaylist', },
                  { title: 'Share', icon: 'share', link: shareLink },
                  { title: 'Download', icon: 'download'}
                ]} />
              }
            </div>
          </div>)
      })}

      {loading && Array.from({ length: skeletonCount }).map((_, index) => (
        <SkeletonLoader key={`skeleton-${index}`} />
      ))}
    </div>
  );
};

export default Home