import { useEffect, useState } from "react";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";
import { getWatchHistory, removeFromHistory } from '../../api/history.api'
import ProfileVideoFeed from '../../components/common/ProfileVideoFeed'
import SkeletonLoader from "../../components/common/SkeletonLoader";

export default function History() {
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

    const menuItems = (video) => [
        {  title: 'Save to playlist', icon: 'saveToPlaylist' },
        { title: 'Save to watch later', icon: 'watchLater' },
        { title: 'Share', icon: 'share' },
        { title: 'Download', icon: 'download' },
        {
            title: 'Remove from watch history',
            icon: 'remove',
            onClick: async()=>{
                const historyItem = historyFeed.find(history => history.video._id==video._id)
                await removeFromHistory(historyItem._id)
                setHistoryFeed((current) => current.filter((item) => item._id !== historyItem._id))
            }
        }
    ]

    const feed = historyFeed?.slice(0,4).map((item) => item.video).filter(Boolean)

    return (
        <ProfileVideoFeed
            error={error}
            loading={loading}
            title="History"
            subtitle="videos watched"
            feed={feed}
            menuItems={menuItems}
            emptyMessage="No history found"
            fallbackErrorMessage="something went wrong, couldn't load history"
        />
    )
};
