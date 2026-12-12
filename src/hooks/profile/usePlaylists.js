import { useEffect, useState } from 'react'
import { getUserPlaylists, getMyPlaylists, deletePlaylist } from '../../api/playlist.api'
import { useParams } from 'react-router-dom'

export default function usePlaylists() {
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

    const menuItems = (playlist) => [
        { title: 'Share', icon: 'share' },
        { title: 'Edit', icon: 'edit' },
        {
            title: 'Delete',
            icon: 'remove',
            onRemove: async () => {
                await deletePlaylist(playlist._id)
                setPlaylists((current) => current.filter((item) => item._id !== playlist._id))
            }
        },
    ]

    return { 
        error, 
        loading, 
        feed:playlists, 
        title:"PlayLists",
        subtitle:"your created playlists",
        menuItems,
        pageTitle: 'PlayLists',
        pageRoute: 'playlists',
        emptyMessage: "No playlists found",
        fallbackErrorMessage:"something went wrong, couldn't load playlists"
    }
}
