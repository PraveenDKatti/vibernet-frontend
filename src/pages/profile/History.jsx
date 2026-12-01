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

    if (!historyFeed) return;

    if (loading) return (
        <div className="space-y-4">
            <div className="flex justify-between">
                <div>
                    <p className="text-xl font-bold">History</p>
                    <p className="text-sm text-gray-500">videos watched</p>
                </div>
                <div className="flex text-sm font-medium h-10 space-x-2">
                    <button className="w-20 rounded-full border border-gray-200">
                        View all
                    </button>
                    <CircleChevronLeft size={40} strokeWidth={0.6} className="text-gray-300" />
                    <CircleChevronRight size={40} strokeWidth={0.6} className="text-gray-300" />
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4 h-50">
                {Array.from({ length: 4 }).map((_, index) => <SkeletonLoader key={index} />)}
            </div>
        </div>
    )

    if (error) return (
        <div>something went wrong, couldn't load history</div>
    )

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

    return (
        <ProfileVideoFeed
            title="History"
            subtitle="videos watched"
            items={historyFeed.map((item) => item.video).filter(Boolean)}
            menuItems={menuItems}
            emptyMessage="No history found"
        />
    )
};
