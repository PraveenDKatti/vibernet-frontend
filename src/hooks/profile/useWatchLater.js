import { useEffect, useState } from 'react'
import { getWatchLaterVideos, removeFromWatchLater } from '../../api/watchlater.api'

export default function useWatchLater() {
    const [watchLaterFeed, setWatchLaterFeed] = useState([]) //watch later videos
    const [loading, setLoading] = useState(true)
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

    const menuItems = (video) => [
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

    const pageMenuItems = [
        { title: 'show unavailable videos', icon: 'eye' },
        { title: 'add videos', icon: 'plus' },
        { title: 'add all to..', icon: 'save' },
        { title: 'Remove watched videos', icon: 'minus' }
    ]

    return {
        error,
        loading,
        feed: watchLaterFeed,
        title: "Watch Later",
        subtitle: "save to watch later",
        menuItems,
        pageMenuItems,
        pageRoute: 'playlists',
        searchParams: {list:"watch-list"},
        emptyMessage: "No videos Found",
        fallbackErrorMessage: "Something went wrong, videos can't be loaded"
    }
}
