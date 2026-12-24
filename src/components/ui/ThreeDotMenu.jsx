import { Clock5, ArrowDownToLine, ListVideo, Forward, EllipsisVertical, Trash, Flag, Pencil, Eye, CircleMinus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import useClickOutside from '../../hooks/useClickOutside'
import useAutoPosition from '../../hooks/useAutoPosition'
import { addToWatchLater } from '../../api/watchlater.api'
import ShareVideo from '../action/ShareVideo'
import SaveToPlaylist from '../action/SaveToPlaylist'
import Report from '../action/Report'
import useAuthStore from '../../store/authStore'
import { createPortal } from 'react-dom'

const optionIcons = {
    watchLater: Clock5,
    download: ArrowDownToLine,
    saveToPlaylist: ListVideo,
    share: Forward,
    remove: Trash,
    report: Flag,
    edit: Pencil,
    eye: Eye,
    pop: CircleMinus,
}

const actionComponents = {
    'Save to playlist': SaveToPlaylist,
    'Share': ShareVideo,
    'Report': Report,
}

function ThreeDotMenu({ options = [], itemId, onToggleMenu }) {
    const [isOpen, setIsOpen] = useState(false)
    const [activeAction, setActiveAction] = useState(null)
    const menuRef = useRef(null)
    const dropdownRef = useRef(null)
    const buttonRef = useRef(null)
    const { isAuthenticated } = useAuthStore()

    useEffect(() => {
        if (!isOpen) return

        const handleWheel = (event) => {
            if (dropdownRef.current?.contains(event.target)) {
                // Allow scrolling inside dropdown
                return
            }
            // Prevent background scrolling
            event.preventDefault()
        }

        window.addEventListener('wheel', handleWheel, {
            passive: false,
            capture: true,
        })

        return () => {
            window.removeEventListener('wheel', handleWheel, true)
        }
    }, [isOpen])

    const closeMenu = () => {
        setIsOpen(false)
    }

    useClickOutside(menuRef, closeMenu, dropdownRef)
    useAutoPosition(dropdownRef, buttonRef, isOpen)

    const handleClick = (event) => {
        event.preventDefault()
        const status = !isOpen
        setIsOpen(status)
        onToggleMenu?.(status)
    }

    const handleAction = async (item) => {
        if (actionComponents[item.title]) {
            setIsOpen(false)
            setActiveAction({
                type: item.title,
                itemId: itemId,
            })
        } else {
            closeMenu()
        }

        if (!isAuthenticated || !itemId) return

        if (item.title === 'Save to watch later') {
            try {
                await addToWatchLater(itemId)
            } catch (err) {
                console.error(err)
            }
        }

        if (item.onRemove) {
            item.onRemove()
            return
        }
    }

    const ActiveAction = activeAction ? actionComponents[activeAction.type] : null

    return (
        <div
            ref={menuRef}
            className='relative inline-flex h-[fit-content]'
            onClick={(event) => event.stopPropagation()}
        >
            <button
                ref={buttonRef}
                type='button'
                aria-label='Open menu'
                aria-expanded={isOpen}
                onClick={handleClick}
                className='cursor-pointer'
            >
                <EllipsisVertical size={20} />
            </button>
            {isOpen && createPortal(
                <div
                    ref={dropdownRef}
                    role='menu'
                    className='fixed z-50 min-w-max rounded-lg bg-white py-2 shadow-[0px_2px_6px_1px_rgb(0_0_0/0.14)]'
                >
                    {options.map((item, index) => {
                        const Icon = optionIcons[item.icon]
                        return (
                            <button
                                key={`${item.icon}-${index}`}
                                onClick={() => handleAction(item)}
                                type='button'
                                role='menuitem'
                                className='flex w-full text-[14px] font-normal cursor-pointer items-center gap-4 whitespace-nowrap h-10 px-3 text-left hover:bg-gray-100'
                            >
                                {Icon && <Icon size={20} />}
                                {item.title}
                            </button>
                        )
                    })}
                </div>,
                document.body
            )}
            {ActiveAction && (
                <ActiveAction
                    itemId={activeAction.itemId}
                    anchorRef={activeAction.type === 'Save to playlist' ? buttonRef : undefined}
                    onClose={() => {
                        setActiveAction(null)
                        onToggleMenu?.(false)
                    }}
                />
            )}
        </div>
    )
}

export default ThreeDotMenu