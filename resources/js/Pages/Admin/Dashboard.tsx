import AdminLayout from "@/Layouts/AdminLayout";
import { PageProps, User } from "@/types";

interface Stats {
    total_users: number;
    total_admins: number;
    active_users: number;
    inactive_users: number;
    new_this_month: number;
}

interface Props extends PageProps {
    stats: Stats;
    recent_users: User[];
}

export default function Dashboard({ stats, recent_users }: Props) {
    const cards = [
        {
            label: "Total Users",
            value: stats.total_users,
            color: "bg-blue-500",
        },
        { label: "Active", value: stats.active_users, color: "bg-green-500" },
        {
            label: "Inactive",
            value: stats.inactive_users,
            color: "bg-yellow-500",
        },
        {
            label: "New This Month",
            value: stats.new_this_month,
            color: "bg-purple-500",
        },
        { label: "Admins", value: stats.total_admins, color: "bg-red-500" },
    ];

    return (
        <AdminLayout title="Dashboard">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                {cards.map((c) => (
                    <div
                        key={c.label}
                        className="bg-white rounded-xl shadow p-5"
                    >
                        <div
                            className={`w-10 h-10 rounded-lg ${c.color} mb-3`}
                        />
                        <p className="text-2xl font-bold text-gray-800">
                            {c.value}
                        </p>
                        <p className="text-sm text-gray-500">{c.label}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow">
                <div className="px-6 py-4 border-b">
                    <h2 className="font-semibold text-gray-700">
                        Recent Users
                    </h2>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Email</th>
                            <th className="px-6 py-3 text-left">Status</th>
                            <th className="px-6 py-3 text-left">Joined</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {recent_users.map((u) => (
                            <tr key={u.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-800">
                                    {u.name}
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    {u.email}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                                    >
                                        {u.is_active ? "Active" : "Inactive"}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-500">
                                    {u.created_at}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}
