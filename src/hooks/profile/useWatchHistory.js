import { useEffect, useState } from "react";
import { getWatchHistory, removeFromHistory } from '../../api/history.api'
import { addToWatchLater } from "../../api/watchlater.api";

export default function useWatchHistory() {
    const [historyFeed, setHistoryFeed] = useState([]) //user video watch history
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchHistory() {
            try {
                setLoading(true)
                const response = await getWatchHistory()
                setHistoryFeed(response.data)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        fetchHistory()
    }, [])

    const videoOptions = (video) => [
        { title: 'Save to playlist', icon: 'saveToPlaylist' },
        { 
            title: 'Save to watch later', 
            icon: 'watchLater',
            onSave: async() => {
                await addToWatchLater(video._id)
            }
        },
        { title: 'Share', icon: 'share' },
        { title: 'Download', icon: 'download' },
        {
            title: 'Remove from watch history',
            icon: 'remove',
            onRemove: async () => {
                const historyItem = historyFeed.find(history => history.video._id == video._id)
                await removeFromHistory(historyItem._id)
                setHistoryFeed((current) => current.filter((item) => item._id !== historyItem._id))
            }
        }
    ]
    
    return {
        error,
        loading,
        feed: historyFeed,
        name: "History",
        videoOptions,
        emptyMessage: "No history found",
        fallbackErrorMessage: "something went wrong, couldn't load history",
    }
}
