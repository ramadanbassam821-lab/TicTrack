"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function GreetingBanner() {
    const [displayName, setDisplayName] = useState("")
    const [greeting, setGreeting] = useState("")
    const [role, setRole] = useState("")
    const [currentDate, setCurrentDate] = useState("")
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        const email = localStorage.getItem("currentUser") || ""
        const name = email.split("@")[0]
        setDisplayName(name.charAt(0).toUpperCase() + name.slice(1))

        // Role detection
        if (email.includes("student")) setRole("Student")
        else if (email.includes("reviewer")) setRole("Financial Manager")
        else if (email.includes("it")) setRole("IT Staff")
        else if (email.includes("teacher")) setRole("Teacher")
        else setRole("Authorized Personnel")

        // Date formatting
        const now = new Date()
        setCurrentDate(now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }))

        const hour = now.getHours()
        if (hour < 12) setGreeting("Good Morning")
        else if (hour < 18) setGreeting("Good Afternoon")
        else setGreeting("Good Evening")
    }, [])

    if (!mounted || !displayName) return null

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group mb-8"
        >
            {/* Premium Glow Effect behind the card */}
            <div className="absolute -inset-0.5 bg-red-600 rounded-[2rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>

            <div className="relative flex items-center gap-6 bg-background/60 backdrop-blur-2xl border border-red-600/30 p-6 rounded-[2rem] overflow-hidden shadow-2xl">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_4s_infinite] pointer-events-none" />

                {/* Avatar Section */}
                <div className="relative shrink-0 flex items-center justify-center">
                    <div className="absolute inset-0 bg-red-600 rounded-2xl blur-lg opacity-20 animate-pulse" />
                    <div className="relative w-20 h-20 rounded-2xl bg-zinc-900 border-2 border-red-600/50 flex items-center justify-center shadow-2xl">
                        <span className="text-4xl font-black text-white italic tracking-tighter">
                            {displayName.charAt(0)}
                        </span>
                    </div>

                    {/* Status Indicator */}
                    <div className="absolute -bottom-1 -right-1 flex items-center justify-center">
                        <span className="relative flex h-5 w-5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-2 border-background"></span>
                        </span>
                    </div>
                </div>

                {/* Text Section */}
                <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full bg-red-600/10 border border-red-600/30 text-[10px] font-black uppercase tracking-[0.2em] text-red-500">
                            Logged in as {role}
                        </span>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-muted/30 px-3 py-1 rounded-full border border-border">
                            {currentDate}
                        </span>
                    </div>

                    <h1 className="text-5xl font-black tracking-tighter flex items-center gap-3">
                        <span className="text-foreground/40">{greeting},</span>
                        <span className="text-foreground">
                            {displayName}
                        </span>
                        <motion.span
                            initial={{ rotate: 0 }}
                            animate={{ rotate: [0, 20, 0, 20, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                            className="inline-block"
                        >
                        </motion.span>
                    </h1>

                    <p className="text-sm font-medium text-muted-foreground/80 flex items-center gap-2">
                        Secure connection established. All systems operational.
                    </p>
                </div>

                {/* Decorative Grid Circles */}
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-40 h-40 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
            </div>

            <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
        </motion.div>
    )
}
