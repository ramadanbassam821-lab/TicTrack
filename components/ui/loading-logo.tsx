import { TicketIcon } from "lucide-react"

export function LoadingLogo() {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
            <div className="relative w-20 h-20">
                {/* Outer spinning ring */}
                <div className="absolute inset-0 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin" />

                {/* Middle pulsing ring */}
                <div className="absolute inset-2 border-4 border-red-400/30 border-b-red-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />

                {/* Inner ticket icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <TicketIcon className="w-8 h-8 text-red-500 animate-pulse" />
                </div>
            </div>
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider animate-pulse">Loading tickets...</p>
        </div>
    )
}

export function LoadingTicketSkeleton() {
    return (
        <div className="bg-card/40 border-2 border-border/50 rounded-[2rem] p-6 animate-pulse">
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted/60 rounded w-1/2" />
                </div>
                <div className="h-6 w-20 bg-muted rounded-full" />
            </div>
            <div className="mt-4 space-y-2">
                <div className="h-3 bg-muted/40 rounded w-full" />
                <div className="h-3 bg-muted/40 rounded w-5/6" />
            </div>
        </div>
    )
}
