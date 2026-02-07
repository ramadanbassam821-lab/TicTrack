import { create } from 'zustand'

interface FireworksState {
    isActive: boolean
    trigger: (duration?: number) => void
    stop: () => void
}

export const useFireworksStore = create<FireworksState>((set) => ({
    isActive: false,
    trigger: (duration = 5000) => {
        set({ isActive: true })
        setTimeout(() => {
            set({ isActive: false })
        }, duration)
    },
    stop: () => set({ isActive: false }),
}))
