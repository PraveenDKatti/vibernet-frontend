
import { useLayoutEffect } from 'react'

export default function useAutoPosition(menuRef, anchorRef, isOpen) {
    useLayoutEffect(() => {
        if (!isOpen) return;

        const menu = menuRef?.current
        const anchor = anchorRef?.current

        if (!menu || !anchor) return;

        const updatePosition = () => {

            // Get dimensions and positions
            const anchorRect = anchor.getBoundingClientRect()
            const menuRect = menu.getBoundingClientRect()
            const viewportWidth = document.documentElement.clientWidth
            const viewportHeight = document.documentElement.clientHeight

            // Calculate maximum allowed positions
            const maxLeft = Math.max(0, viewportWidth - menuRect.width)
            const maxTop = Math.max(0, viewportHeight - menuRect.height)

            // Preferred positions
            const preferredRight = anchorRect.right - 20
            const preferredTop = anchorRect.bottom + 8

            // Horizontal placement: right first, then left
            const left = preferredRight + menuRect.width <= viewportWidth
                ? preferredRight
                : anchorRect.left - menuRect.width + 20

            // Vertical placement: bottom first, then top
            const top = preferredTop + menuRect.height <= viewportHeight
                ? preferredTop
                : anchorRect.top - menuRect.height - 8

            // Keep menu within viewport
            menu.style.left = `${Math.min(Math.max(0, left), maxLeft)}px`
            menu.style.top = `${Math.min(Math.max(0, top), maxTop)}px`
        }

        updatePosition()

        const resizeObserver = new ResizeObserver(updatePosition)
        resizeObserver.observe(menu)

        window.addEventListener('resize', updatePosition)

        return () => {
            resizeObserver.disconnect()
            window.removeEventListener('resize', updatePosition)
        }

    }, [menuRef, anchorRef, isOpen])
}
