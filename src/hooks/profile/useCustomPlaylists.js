import { useEffect, useState } from 'react'
import { getUserPlaylists, getMyPlaylists, deletePlaylist, removeVideoFromPlaylist } from '../../api/playlist.api'
import { useParams } from 'react-router-dom'

export default function useCustomPlaylists() {
    const { username } = useParams()
    const [playlists, setPlaylists] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchPlaylists() {
            setLoading(true)
            try {
                const response = username
                    ? await getUserPlaylists(username) // public
                    : await getMyPlaylists() // logged-in user

                setPlaylists(response.data)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }

        fetchPlaylists()
    }, [username])

    const actions = {
        libraryOptions: (playlist) => [
            { title: 'Edit Playlist', icon: 'edit' },
            {
                title: 'Delete Playlist',
                icon: 'remove',
                onRemove: async () => {
                    await deletePlaylist(playlist._id)
                    setPlaylists((current) => current.filter((item) => item._id !== playlist._id))
                }
            }
        ],
        pageMenuItems: (playlist) => [
            { title: 'Edit Playlist', icon: 'edit' },
            { title: 'Share', icon: 'share' },
            { title: 'Download', icon: 'download' },
            { title: 'Show unavailable videos', icon: 'eye' },
            {
                title: 'Delete Playlist',
                icon: 'remove',
                onRemove: async () => {
                    await deletePlaylist(playlist._id)
                    setPlaylists((current) => current.filter((item) => item._id !== playlist._id))
                }
            }
        ],
        videoOptions: (playlist, video) => [
            { title: 'Save to playlist', icon: 'saveToPlaylist' },
            { title: 'Save to watch later', icon: 'watchLater' },
            { title: 'Share', icon: 'share' },
            {
                title: `Remove from ${playlist.name}`,
                icon: 'remove',
                onRemove: async () => {
                    await removeVideoFromPlaylist(playlist._id, video._id)
                    setPlaylists((current) => current.filter((item) => item._id !== video._id))
                }
            },
        ]
    }

    const feed = playlists.map(playlist => ({
        ...playlist,
        slug: playlist.name.toLowerCase().replace(/\s+/g, '-'),
        actions,
    }))

    return {
        feed,
        content: {
            error,
            loading,
        }
    }
}
