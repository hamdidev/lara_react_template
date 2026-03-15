import AdminLayout from "@/Layouts/AdminLayout";
import { PageProps, PaginatedData, User } from "@/types";
import { Link, router } from "@inertiajs/react";
import { FormEvent, useState } from "react";

interface Props extends PageProps {
    users: PaginatedData<User>;
    filters: { search?: string; role?: string };
}

export default function UsersIndex({ users, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? "");

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get("/admin/users", { search }, { preserveState: true });
    };

    return (
        <AdminLayout title="Users">
            <div className="flex items-center justify-between mb-6">
                <form onSubmit={handleSearch} className="flex gap-2">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search name, email or username..."
                        className="border rounded-lg px-3 py-2 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700"
                    >
                        Search
                    </button>
                </form>
                <Link
                    href="/admin/users/create"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                >
                    + Add User
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Username</th>
                            <th className="px-6 py-3 text-left">Email</th>
                            <th className="px-6 py-3 text-left">Role</th>
                            <th className="px-6 py-3 text-left">Status</th>
                            <th className="px-6 py-3 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.data.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-800">
                                    {user.name}
                                </td>
                                <td className="px-6 py-4 text-gray-500">
                                    @{user.username}
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    {user.email}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${user.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}
                                    >
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() =>
                                            router.patch(
                                                `/admin/users/${user.id}/toggle-active`,
                                            )
                                        }
                                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${user.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                                    >
                                        {user.is_active ? "Active" : "Inactive"}
                                    </button>
                                </td>
                                <td className="px-6 py-4 flex gap-3">
                                    <Link
                                        href={`/admin/users/${user.id}/edit`}
                                        className="text-blue-600 hover:underline"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() =>
                                            confirm("Delete user?") &&
                                            router.delete(
                                                `/admin/users/${user.id}`,
                                            )
                                        }
                                        className="text-red-500 hover:underline"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="px-6 py-4 border-t flex items-center justify-between text-sm text-gray-500">
                    <span>
                        Showing {users.from}–{users.to} of {users.total}
                    </span>
                    <div className="flex gap-1">
                        {users.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url ?? "#"}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-3 py-1 rounded ${link.active ? "bg-blue-600 text-white" : link.url ? "hover:bg-gray-100" : "text-gray-300 cursor-default"}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
