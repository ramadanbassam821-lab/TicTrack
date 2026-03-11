"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function WelcomeScreen() {
    const [displayName, setDisplayName] = useState("")
    const [isVisible, setIsVisible] = useState(true)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        
        // Check if already shown in this session
        const hasShown = sessionStorage.getItem("welcomeShown")
        if (hasShown) {
            setIsVisible(false)
            return
        }

        const email = localStorage.getItem("currentUser") || ""
        const name = email.split("@")[0]
        setDisplayName(name.charAt(0).toUpperCase() + name.slice(1))

        // Mark as shown
        sessionStorage.setItem("welcomeShown", "true")

        // Auto-hide after 3 seconds
        const timer = setTimeout(() => {
            setIsVisible(false)
        }, 3000)

        return () => clearTimeout(timer)
    }, [])

    if (!mounted) return null

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-white text-black"
                >
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                        className="text-center"
                    >
                        <h1 className="text-6xl font-black tracking-tighter">
                            Hello, <span className="text-red-600">{displayName}</span>
                        </h1>
                        <p className="mt-4 text-zinc-400 font-medium uppercase tracking-[0.3em] text-sm">
                            Welcome Back to TicTrack
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
