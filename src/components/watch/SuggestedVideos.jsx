import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllVideos } from '../../api/video.api'
import { formatActionTime } from "../../utils/formatActionTime"
import { formatCount } from '../../utils/formatCount'
import SkeletonLoader from '../common/SkeletonLoader'
import ThreeDotMenu from '../ui/ThreeDotMenu'

export default function SuggestedVideos() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [suggestedVideos, setSugggestedVideos] = useState([]) //Suggested videos at Watch page 

    useEffect(() => {
        async function fetchVideos() {
            setLoading(true)
            try {
                const response = await getAllVideos()
                setSugggestedVideos(response.data.docs)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchVideos()
    }, [])

    if (loading) return (
        <div className='hidden lg:block col-span-3 space-y-4'>
            <div className='flex space-x-4 text-xs h-25'>
                <SkeletonLoader />
            </div>
        </div>
    )

    if (error) {
        return <p role="alert">Couldn’t load suggested videos.</p>;
    }

    if (suggestedVideos.length === 0) {
        return <p>No suggested videos yet.</p>;
    }

    return (
        <div className='hidden lg:block col-span-3 space-y-4'>
            {suggestedVideos.map((video) => {
                const viewsCount = formatCount(video.views)

                return (
                    <div key={video._id} className='flex space-x-4 text-xs h-25'>
                        <div className='aspect-video w-[40%]'>
                            <video
                                src={video.videoFile}
                                muted
                                playsInline
                                onMouseEnter={(e) => e.currentTarget.play()}
                                onMouseLeave={(e) => {
                                    e.currentTarget.pause();
                                    e.currentTarget.currentTime = 0;
                                }}
                                style={{ width: '100%', height: '100%', borderRadius: '12px' }}
                                onError={(e) => console.log("Error loading video:", e)}
                            />
                        </div>
                        <div className='w-[50%] h-full text-gray-500'>
                            <p className='font-bold text-black'>{video.title}</p>
                            <Link to={`/${video.owner?.username}`}>
                                <p className="z-50 text-sm text-gray-500 hover:text-gray-800 hover:underline">
                                    {video.owner?.username || video.username}
                                </p>
                            </Link>
                            <p>{viewsCount} {formatActionTime(video.createdAt)} </p>
                        </div>
                        <ThreeDotMenu
                            itemId={video._id} 
                            items={[
                                {title:'Save to playlist', icon:'saveToPlaylist'}, 
                                {title:'Save to watch later', icon:'watchLater'},
                                {title:'Share', icon:'share'},
                                {title:'Download', icon:'download'}
                            ]}/>
                    </div>
                )
            })
            }
        </div>
    )
}
