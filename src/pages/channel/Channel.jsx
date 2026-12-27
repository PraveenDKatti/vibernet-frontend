import React, { useState, useEffect } from "react"
import { NavLink, Outlet, useParams, useNavigate } from "react-router-dom"
import { subscribeChannel, unsubscribeChannel } from "../../api/subscription.api"
import { channelProfile } from "../../api/user.api"
import useAuthStore from "../../store/authStore"
import LoadingScreen from "../../components/common/LoadingScreen"
import NotFound from "../NotFound"

const tabs = [
    { id: "Home", label: "Home" },
    { id: "Videos", label: "Videos" },
    { id: "Playlists", label: "Playlists" },
    { id: "Community", label: "Community" },
    { id: "Channel", label: "Channel" },
];

export default function Channel() {

    const [channel, setChannel] = useState(null);
    const [subscribers, setSubscribers] = useState(0);
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)

    const { user } = useAuthStore();
    const isOwner = user?._id === channel?._id;
    const navigate = useNavigate();

    const { username: routeUsername } = useParams() 
    const isValidRoute = routeUsername?.startsWith("@") && routeUsername.length > 1;
    const username = isValidRoute ? routeUsername.slice(1) : null;

    useEffect(() => {
        async function fetchChannelData() {
            try {
                setLoading(true);

                const { data } = await channelProfile(username);
                setChannel(data);
                setIsSubscribed(data.isSubscribed || false);
                setSubscribers(data.subscribersCount || 0);
            } catch (error) {
                setError("Failed to fetch channel data:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchChannelData();
    }, [username]);

    if (!username) {
        return <NotFound />;
    }

    const handleSubscription = async (e) => {
        if (!user) {
            navigate("/login");
            return;
        }
        setLoading(true)
        try {
            const newIsSubscribed = !isSubscribed;
            setIsSubscribed(newIsSubscribed);
            setSubscribers(prev => prev + (newIsSubscribed ? 1 : -1));

            if (e.currentTarget.textContent === "Subscribe") {
                await subscribeChannel(username);
            } else if (e.currentTarget.textContent === "Subscribed") {
                await unsubscribeChannel(username);
            }
        } catch (error) {
            setIsSubscribed(prev => !prev);
            setSubscribers(prev => prev + (isSubscribed ? -1 : 1));
            setError(error)
        } finally {
            setLoading(false)
        }
    };

    const activeTabs = tabs.filter(tab => {
        if (tab.id === "Channel") {
            return isOwner;
        }
        return true;
    });

    if(error) {
        return <p role="alert">{error}</p>;
    }

    if (!channel) {
        return (
            <div className="flex justify-center items-center h-60">
                <p className="text-gray-500">Channel not found</p>
            </div>
        );
    }

    if(channel && loading) {
        return <LoadingScreen />
    }

    return (
        <div>
            <div className="relative">
                <div className="md:px-10 space-y-4">
                    {/* Cover */}
                    <div className="h-44">
                        <img
                            src={channel.cover}
                            alt="cover"
                            className="rounded-xl w-full h-full object-cover"
                        />
                    </div>

                    {/* Channel Header */}
                    <div className="md:flex items-center justify-between space-y-4">
                        <div className="flex items-center gap-4">
                            <img
                                src={channel.avatar}
                                alt="avatar"
                                className="rounded-full w-20 h-20 md:w-40 md:h-40 object-cover"
                            />

                            <div className="flex-1 space-y-1 md:space-y-2">
                                <p className="text-4xl font-bold">{channel.fullName}</p>

                                <div className="md:flex text-sm space-x-1 text-gray-500">
                                    <p>@{channel.username}</p>
                                    <span className="hidden md:inline">•</span>
                                    <p>{subscribers} followers</p>
                                </div>

                                <div className="flex text-gray-500 text-sm">
                                    <p>More about this channel</p>
                                    <p className="ml-1 cursor-pointer hover:underline">
                                        ...more
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Button */}
                        <div className="flex gap-4 h-10">
                            {isOwner ? (
                                <button
                                    onClick={() => navigate("channel")}
                                    className="rounded-full bg-gray-100 px-4 hover:bg-gray-200 transition"
                                >
                                    Customize Channel
                                </button>
                            ) : (
                                <button
                                    onClick={(e) => handleSubscription(e)}
                                    className={`rounded-full px-4 py-2 w-full md:auto transition font-medium ${isSubscribed
                                        ? "bg-gray-200 text-black hover:bg-gray-300"
                                        : "bg-black text-white hover:bg-gray-800"
                                        }`}
                                >
                                    {isSubscribed ? "Subscribed" : "Subscribe"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div>
                    <div className="absolute w-full -bottom-[1px] border-b border-gray-200"></div>
                    <div className="flex md:px-10">
                        {activeTabs.map(({ id, label }) => (
                            <NavLink
                                key={id}
                                to={label === "Home" ? "" : label.toLowerCase()}
                                end={label === "Home"}
                                className={({ isActive }) =>
                                    `py-3 mr-8 font-medium border-b-2 transition ${isActive
                                        ? "border-black text-black"
                                        : "border-transparent text-gray-500 hover:border-gray-400"
                                    }`
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tab Content */}
            <div className="md:px-8 md:py-6">
                <Outlet context={{ channel, isOwner }} />
            </div>

            {loading && <LoadingScreen />}
        </div>
    );
}
