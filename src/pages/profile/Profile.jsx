import useAuthStore from "../../store/authStore";
import useWatchHistory from "../../hooks/profile/useWatchHistory";
import { Link } from "react-router-dom";
import HistoryFeed from "./HistoryFeed";
import ProfileLibrary from "./ProfileLibrary";
import usePlaylists from "../../hooks/profile/usePlaylists";

export default function Profile() {

    const { user } = useAuthStore()
    const watchHistory = useWatchHistory()
    const library = usePlaylists()

    if (!user) return;

    return (
        <div>
            {/* Profile Header */}
            <div className="flex h-[135px] items-center gap-4">
                <img src={user?.avatar} className="rounded-full w-30 h-30" />
                <div className="space-y-2">
                    <p className="text-4xl font-bold">{user?.fullName}</p>
                    <Link to={`/@${user.username}`}>
                        <div className="flex text-sm space-x-1 text-gray-600">
                            <p>@{user?.username}</p>
                            <span>•</span>
                            <p>View Channel</p>
                        </div>
                    </Link>
                </div>
            </div >

            {/* Sections */}
            < div className="space-y-10 my-6" >
                <HistoryFeed watchHistory={watchHistory} />
                <ProfileLibrary library={library} />
            </div >
        </div >
    );
}
