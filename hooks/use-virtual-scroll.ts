import { useState, useMemo, useCallback } from 'react'

interface VirtualScrollOptions {
    itemHeight: number
    containerHeight: number
    bufferSize?: number
}

export function useVirtualScroll<T>(
    items: T[],
    { itemHeight, containerHeight, bufferSize = 5 }: VirtualScrollOptions
) {
    const [scrollTop, setScrollTop] = useState(0)

    const visibleRange = useMemo(() => {
        const start = Math.max(0, Math.floor(scrollTop / itemHeight) - bufferSize)
        const end = Math.min(
            items.length,
            Math.ceil((scrollTop + containerHeight) / itemHeight) + bufferSize
        )
        return { start, end }
    }, [scrollTop, items.length, itemHeight, containerHeight, bufferSize])

    const visibleItems = useMemo(() => {
        return items.slice(visibleRange.start, visibleRange.end)
    }, [items, visibleRange.start, visibleRange.end])

    const totalHeight = items.length * itemHeight

    const offsetY = visibleRange.start * itemHeight

    const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
        setScrollTop(e.currentTarget.scrollTop)
    }, [])

    return {
        visibleItems,
        visibleRange,
        totalHeight,
        offsetY,
        handleScroll,
    }
}
