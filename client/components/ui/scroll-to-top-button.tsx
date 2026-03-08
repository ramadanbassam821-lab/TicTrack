"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ScrollToTopButtonProps {
    scrollContainerSelector?: string
}

export function ScrollToTopButton({ scrollContainerSelector }: ScrollToTopButtonProps) {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const handleScroll = (e: Event) => {
            const target = e.target as HTMLElement
            // Show button when scrolled down 300px
            setIsVisible(target.scrollTop > 300)
        }

        const container = scrollContainerSelector
            ? document.querySelector(scrollContainerSelector)
            : window

        if (container) {
            container.addEventListener('scroll', handleScroll as EventListener)
        }

        return () => {
            if (container) {
                container.removeEventListener('scroll', handleScroll as EventListener)
            }
        }
    }, [scrollContainerSelector])

    const scrollToTop = () => {
        const container = scrollContainerSelector
            ? document.querySelector(scrollContainerSelector)
            : window

        if (container) {
            container.scrollTo({
                top: 0,
                behavior: 'smooth'
            })
        }
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            className={cn(
                "fixed bottom-8 right-8 z-50 rounded-full w-14 h-14 shadow-2xl border-0 transition-all duration-500 ease-out group",
                "bg-background/80 backdrop-blur-md hover:bg-background/90",
                "shadow-red-900/20 dark:shadow-black/50",
                isVisible
                    ? "translate-y-0 opacity-100 scale-100 rotate-0"
                    : "translate-y-24 opacity-0 scale-50 rotate-45 pointer-events-none"
            )}
            onClick={scrollToTop}
        >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-red-600 to-red-400 opacity-20 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-[2px] rounded-full bg-background z-10 flex items-center justify-center group-hover:bg-transparent transition-colors duration-500">
                <ArrowUp className="w-6 h-6 text-foreground group-hover:text-white transition-colors duration-500" />
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-red-500 blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-500 -z-10" />
        </Button>
    )
}
