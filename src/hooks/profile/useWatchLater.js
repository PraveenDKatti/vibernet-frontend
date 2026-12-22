import { useEffect, useState } from 'react'
import { getWatchLaterVideos, removeFromWatchLater } from '../../api/watchlater.api'

export default function useWatchLater() {
    const [watchLaterFeed, setWatchLaterFeed] = useState([]) //watch later videos
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchWatchList() {
            try {
                setLoading(true)
                const response = await getWatchLaterVideos()
                setWatchLaterFeed(response.data)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchWatchList()
    }, [])


    const actions = {
        libraryOptions: () => [
            { title: 'Download', icon: 'download' }
        ],
        pageMenuItems: () => [
            { title: 'Download', icon: 'download' },
            { title: 'Show unavailable videos', icon: 'eye' },
            { title: 'Remove watched videos', icon: 'minus' }
        ],
        videoOptions: (video) => [
            { title: 'Save to playlist', icon: 'saveToPlaylist' },
            { title: 'Share', icon: 'share' },
            { title: 'Download', icon: 'download' },
            {
                title: 'Remove from watch later',
                icon: 'remove',
                onRemove: async () => {
                    const watchLaterItem = watchLaterFeed.find((item) => item.video._id == video._id)
                    await removeFromWatchLater(watchLaterItem.video._id)
                    setWatchLaterFeed((current) => current.filter((item) => item._id !== watchLaterItem._id))
                },
                onSave: async () => {
                    await addToWatchLater(video._id)
                }
            }
        ]
    }

    return {
        videos: watchLaterFeed,
        name: "watch later",
        slug: "watch-later",
        content: {
            error,
            loading,
        },
        visibility: "private",
        actions,
    }
}
