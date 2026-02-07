import { AdminSidebar } from "@/components/admin/admin-sidebar"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-zinc-950">
            <AdminSidebar />
            <div className="flex-1 ml-80 transition-all duration-300">
                {children}
            </div>
        </div>
    )
}
