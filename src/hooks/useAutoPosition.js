
import { useLayoutEffect } from 'react'

export default function useAutoPosition(menuRef, anchorRef, isOpen) {
  useLayoutEffect(() => {
    if (!isOpen) return;

    const menu = menuRef?.current
    const anchor = anchorRef?.current
    if (!menu || !anchor) return;

    const updatePosition = () => {
      const anchorRect = anchor.getBoundingClientRect()
      const menuRect = menu.getBoundingClientRect()
      const gap = 8
      const viewportWidth = document.documentElement.clientWidth
      const viewportHeight = document.documentElement.clientHeight
      const maxLeft = Math.max(gap, viewportWidth - menuRect.width - gap)
      const maxTop = Math.max(gap, viewportHeight - menuRect.height - gap)
      const preferredTop = anchorRect.bottom + gap
      const top = preferredTop + menuRect.height <= viewportHeight - gap
        ? preferredTop
        : anchorRect.top - menuRect.height - gap
      const left = anchorRect.right - menuRect.width

      menu.style.left = `${Math.min(Math.max(gap, left), maxLeft)}px`
      menu.style.top = `${Math.min(Math.max(gap, top), maxTop)}px`
    }

    updatePosition()
    const resizeObserver = new ResizeObserver(updatePosition)
    resizeObserver.observe(menu)
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [menuRef, anchorRef, isOpen])
}
