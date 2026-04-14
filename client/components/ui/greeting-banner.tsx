"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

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

        if (email.includes("student")) setRole("Student")
        else if (email.includes("reviewer")) setRole("Financial Manager")
        else if (email.includes("it")) setRole("IT Staff")
        else if (email.includes("teacher")) setRole("Teacher")
        else setRole("Authorized Personnel")

        const now = new Date()
        setCurrentDate(now.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
        }))

        const hour = now.getHours()
        if (hour < 12) setGreeting("Good Morning")
        else if (hour < 18) setGreeting("Good Afternoon")
        else setGreeting("Good Evening")
    }, [])

    if (!mounted || !displayName) return null

    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-3 mb-6"
        >
            {/* Avatar */}
            <div className="relative shrink-0">
                <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center">
                    <span className="text-sm font-bold text-red-500">
                        {displayName.charAt(0)}
                    </span>
                </div>
                {/* Online dot */}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-background" />
            </div>

            {/* Text */}
            <div className="flex flex-col">
                <span className="text-base font-semibold text-foreground leading-tight">
                    {greeting}, <span className="text-red-500">{displayName}</span>
                </span>
                <span className="text-xs text-muted-foreground">
                    {role} · {currentDate}
                </span>
            </div>
        </motion.div>
    )
}

