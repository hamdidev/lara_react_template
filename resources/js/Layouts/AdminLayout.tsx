import { Link, usePage } from "@inertiajs/react";
import { ReactNode } from "react";
import { PageProps } from "@/types";

interface Props {
    children: ReactNode;
    title?: string;
}

export default function AdminLayout({ children, title = "Admin" }: Props) {
    const { auth, flash } = usePage<PageProps>().props;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-700">
                    <span className="text-xl font-bold tracking-tight">
                        Admin Panel
                    </span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1">
                    <NavLink href="/admin/dashboard" label="Dashboard" />
                    <NavLink href="/admin/users" label="Users" />
                    <NavLink href="/admin/settings" label="Settings" />
                </nav>

                <div className="px-4 py-4 border-t border-gray-700 text-sm text-gray-400">
                    <p className="font-medium text-white">{auth.user?.name}</p>
                    <p className="text-xs mb-2">{auth.user?.email}</p>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="text-red-400 hover:text-red-300 text-xs"
                    >
                        Logout
                    </Link>
                </div>
            </aside>

            {/* Main content */}
            <div className="pl-64 flex flex-col min-h-screen">
                <header className="h-16 bg-white shadow flex items-center px-8">
                    <h1 className="text-lg font-semibold text-gray-700">
                        {title}
                    </h1>
                </header>

                <main className="flex-1 p-8">
                    {flash.success && (
                        <div className="mb-4 rounded bg-green-100 border border-green-300 text-green-800 px-4 py-3 text-sm">
                            {flash.success}
                        </div>
                    )}
                    {flash.error && (
                        <div className="mb-4 rounded bg-red-100 border border-red-300 text-red-800 px-4 py-3 text-sm">
                            {flash.error}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}

function NavLink({ href, label }: { href: string; label: string }) {
    const active = window.location.pathname.startsWith(href);
    return (
        <Link
            href={href}
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                active
                    ? "bg-gray-700 text-white"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
            }`}
        >
            {label}
        </Link>
    );
}
