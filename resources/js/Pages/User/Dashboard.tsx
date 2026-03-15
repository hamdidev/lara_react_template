import { PageProps } from "@/types";
import { Link } from "@inertiajs/react";

export default function UserDashboard({ auth }: PageProps) {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow px-8 h-16 flex items-center justify-between">
                <span className="font-bold text-gray-800">My App</span>
                <div className="flex items-center gap-4 text-sm">
                    {auth.user?.avatar && (
                        <img
                            src={auth.user.avatar}
                            alt="avatar"
                            className="w-8 h-8 rounded-full"
                        />
                    )}
                    <span className="text-gray-600">{auth.user?.name}</span>
                    <Link
                        href="/dashboard/profile"
                        className="text-blue-600 hover:underline"
                    >
                        Profile
                    </Link>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="text-red-500 hover:underline"
                    >
                        Logout
                    </Link>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto py-12 px-4">
                <h1 className="text-2xl font-bold text-gray-800 mb-1">
                    Welcome back, {auth.user?.name}!
                </h1>
                <p className="text-gray-500 mb-8">
                    @{auth.user?.username} · {auth.user?.email}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {["Feature A", "Feature B", "Feature C"].map((f) => (
                        <div key={f} className="bg-white rounded-xl shadow p-6">
                            <h3 className="font-semibold text-gray-700 mb-2">
                                {f}
                            </h3>
                            <p className="text-sm text-gray-500">
                                Placeholder — extend for your app.
                            </p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
