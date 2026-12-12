import useAuthStore from "../../store/authStore";
import ProfileVideoFeed from "../../components/common/ProfileVideoFeed";
import useWatchHistory from "../../hooks/profile/useWatchHistory";
import useWatchLater from "../../hooks/profile/useWatchLater";
import useLikedVideos from "../../hooks/profile/useLikedVideos";
import usePlaylists from "../../hooks/profile/usePlaylists";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user } = useAuthStore()
  const playlists = usePlaylists()
  const watchHistory = useWatchHistory()
  const watchLater = useWatchLater()
  const likedVideos = useLikedVideos()

  playlists.feed = playlists.feed.slice(0, 8)
  watchHistory.feed = watchHistory.feed.map(item => item.video).slice(0, 8).filter(Boolean)
  watchLater.feed = watchLater.feed.map(item => item.video).slice(0, 8).filter(Boolean)
  likedVideos.feed = likedVideos.feed?.slice(0, 8).filter(Boolean)

  if (!user) return;

  return (
    <div>
      {/* Profile Header */}
      <div className="flex h-[135px] items-center gap-4">
        <img src={user?.avatar} className="rounded-full w-30 h-30" />
        <div className="space-y-2">
          <p className="text-4xl font-bold">{user?.fullName}</p>
          <Link to={`/${user.username}`}>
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
        <ProfileVideoFeed section={watchHistory} />
        <ProfileVideoFeed section={playlists} />
        <ProfileVideoFeed section={watchLater} />
        <ProfileVideoFeed section={likedVideos} />
      </div >
    </div >
  );
}
