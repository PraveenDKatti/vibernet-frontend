import { useMemo } from 'react'
import useLikedVideos from './useLikedVideos'
import useWatchLater from './useWatchLater'
import useCustomPlaylists from './useCustomPlaylists'

export default function usePlaylists() {

    const likedList = useLikedVideos()
    const watchList = useWatchLater()
    const allPlaylists = useCustomPlaylists()

    const playlists = useMemo(() => [
        {
            ...likedList,
            emptyMessage: 'No videos found',
            fallbackErrorMessage: "Something went wrong, videos can't be loaded"
        },
        {
            ...watchList,
            emptyMessage: 'No videos found',
            fallbackErrorMessage: "Something went wrong, videos can't be loaded"
        },
        ...(allPlaylists.feed ?? []).map(playlist => ({
            ...playlist,
            content: {
                loading: false,
                error: null
            },
            emptyMessage: 'No videos found',
            fallbackErrorMessage: "Something went wrong, videos can't be loaded"
        }))
    ], [
        likedList,
        watchList,
        allPlaylists.feed
    ])

    return {
        playlists,
        content: {
            ...allPlaylists.content,
            fallbackErrorMessage: "Something went wrong, playlists can't be loaded"
        }
    }
}

