import React, { useEffect, useState } from 'react'
import { getAllVideos } from '../../api/video.api'
import SkeletonLoader from '../common/SkeletonLoader'
import VideoCard from '../common/VideoCard'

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
        <div className='hidden lg:flex lg:flex-col lg:gap-4 col-span-3'>
            {suggestedVideos.map((video) => (
                <VideoCard
                    key={video._id}
                    video={video}
                    avatar={false}
                    split={true}
                    thumbnailClassName="w-1/2"
                    detailsClassName="w-1/2"
                    options={[
                        { title: 'Save to playlist', icon: 'saveToPlaylist' },
                        { title: 'Save to watch later', icon: 'watchLater' },
                        { title: 'Share', icon: 'share' },
                        { title: 'Download', icon: 'download' }
                    ]} />
                ))
            }
        </div>
    )
}
