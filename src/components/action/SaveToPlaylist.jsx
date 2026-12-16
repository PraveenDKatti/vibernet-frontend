import React, { useCallback, useEffect, useRef, useState } from 'react'
import Modal from '../ui/Modal'
import useAuthStore from '../../store/authStore'
import { createPlaylist, addVideoToPlaylist, getMyPlaylists } from '../../api/playlist.api'
import { Bookmark } from 'lucide-react'
import useClickOutside from '../../hooks/useClickOutside'
import SubscribePrompt from '../common/SubscribePrompt'
import useAutoPosition from '../../hooks/useAutoPosition'
import { createPortal } from 'react-dom'

function SaveToPlaylist({onClose, itemId, anchorRef}) {
    const [playlists, setPlaylists] = useState([])
    const [name, setName] = useState('')
    const [visibility, setVisibility] = useState('')
    const [isOpen, setIsOpen] = useState(false)

    const { isAuthenticated } = useAuthStore()
    const playlistRef = useRef(null)
    const popupRef = useRef(null)

    useClickOutside(
        playlistRef,
        () => {
            if (!isOpen) onClose?.()
        },
        popupRef
    )
    useAutoPosition(popupRef, anchorRef, Boolean(anchorRef))
    const fetchPlaylists = useCallback(async()=>{
        const response = await getMyPlaylists()
        console.log(response)
        setPlaylists(response.data)
    },[itemId])

    useEffect(()=>{
        fetchPlaylists()
    },[])

    const handlePlaylist = async (playlist, itemId) => {
        try {
            await addVideoToPlaylist(playlist._id, itemId)
        } catch (err) {
            console.error(err)
        }
    }

    const createNewPlaylist = async (event) => {
        event.preventDefault()
        try {
            const response = await createPlaylist({ name, visibility })
            handlePlaylist(response.data, itemId)
        } catch (err) {
            console.error(err)
        } finally {
            setName('')
            setVisibility('')
        }
    }

    const playlistPopup = (
        <div
            ref={popupRef}
            className={`${anchorRef ? 'fixed z-[60]' : 'absolute bottom-9'} shadow-md bg-white p-3 w-50 md:w-75 space-y-4 rounded-md`}
        >
            <p className='font-medium'>Save to..</p>
            {playlists.length == 0 ? <p className='text-center'>No playlists</p> :
                playlists.map((playlist) => (
                    <div key={playlist._id} className='flex gap-4 h-8 items-center justify-between'>
                        <div className="w-14 h-full relative flex justify-center cursor-pointer">
                            <div className="w-[80%] h-[90%] absolute bg-black/50 rounded-md" ></div>
                            <img src={playlist.videos[0].thumbnail} alt="" className="w-full absolute top-1 h-full rounded-md" />
                        </div>
                        <div className='flex-1'>
                            <p className='text-sm'>{playlist.name}</p>
                            <p className='text-sm text-gray-500'>{playlist.visibility}</p>
                        </div>
                        <Bookmark
                            size={20}
                            onClick={() => handlePlaylist(playlist, itemId)} />
                    </div>
                ))}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className='w-full rounded-full bg-gray-100 px-3 py-2'>
                Create Playlist
            </button>
            {isOpen && (
                <Modal>
                    <form onSubmit={createNewPlaylist} className='rounded-md bg-white p-4 space-y-3'>
                        <h4 className='text-left'>New Playlist</h4>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder='name'
                            className='w-full border-1 border-black/30 outline-none p-3 rounded-lg' />
                        <select
                            value={visibility}
                            onChange={(e) => setVisibility(e.target.value)}
                            name="visibility"
                            className='w-full border-1 border-black/30 outline-none p-3 rounded-lg'>
                            <option value="" disabled>visibility</option>
                            <option value="private">Private</option>
                            <option value="public">Public</option>
                        </select>
                        <div className='space-x-2 flex justify-end'>
                            <button
                                onClick={() => setIsOpen(false)}
                                className='rounded-full border-1 border-black/30 hover:border-none hover:bg-gray-100 p-3'>
                                Cancel</button>
                            <button
                                type='submit'
                                className={`rounded-full border-none ${name.length === 0 ? "opacity-50 bg-gray-200" : "opacity-100 bg-black text-white"} p-3`}>
                                Create</button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    )

    return (
        <div ref={playlistRef}>
            {!isAuthenticated ?
                <SubscribePrompt
                    title='Want to watch this again later?'
                    label='Sign in to add this video to a playlist.'
                />
                : anchorRef
                    ? createPortal(playlistPopup, document.body)
                    : playlistPopup}
        </div>
    )
}

export default SaveToPlaylist