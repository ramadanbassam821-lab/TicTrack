"use client"

import { useState, useEffect, useRef } from 'react'
import { Ticket } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { LoadingLogo } from '@/components/ui/loading-logo'

interface LazyTicketItemProps {
    children: React.ReactNode
    minHeight?: number
}

export function LazyTicketItem({ children, minHeight = 400 }: LazyTicketItemProps) {
    const [isVisible, setIsVisible] = useState(false)
    const elementRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            { rootMargin: "300px" } // Preload 300px before
        )

        if (elementRef.current) {
            observer.observe(elementRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <div ref={elementRef} style={{ minHeight: isVisible ? 'auto' : minHeight }} className="transition-all duration-500">
            {isVisible ? (
                <div className="animate-in fade-in duration-700 slide-in-from-bottom-4">
                    {children}
                </div>
            ) : (
                <Card className="border-2 border-dashed border-border/50 bg-muted/5 rounded-[2.5rem] overflow-hidden opacity-60">
                    <CardContent className="h-[400px] flex flex-col items-center justify-center gap-4">
                        <div className="scale-75 opacity-50">
                            <LoadingLogo />
                        </div>
                        <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em] animate-pulse">Loading Dispatch...</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
