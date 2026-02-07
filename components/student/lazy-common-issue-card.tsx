"use client"

import { useEffect, useRef, useState } from "react"
import { CommonIssueCard } from "./common-issues"
import type { CommonIssue } from "./common-issues"
import { Spinner } from "@/components/ui/spinner"

interface LazyCommonIssueCardProps {
  issue: CommonIssue
  index: number
}

export default function LazyCommonIssueCard({ issue, index }: LazyCommonIssueCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: "100px", // Start loading 100px before the card enters viewport
        threshold: 0.1,
      }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [])

  return (
    <div ref={cardRef} className="min-h-[300px]">
      {isVisible ? (
        <CommonIssueCard issue={issue} index={index} />
      ) : (
        <div className="h-[300px] bg-card border-2 border-dashed border-border/50 rounded-[2.5rem] flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Loading Protocol...</p>
        </div>
      )}
    </div>
  )
}

