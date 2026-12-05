import { connectDb } from "@/server/db/connect";
import { requireAdminPage } from "@/server/auth/guards";
import { User } from "@/server/models/user";
import { ApiKey } from "@/server/models/api-key";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  await requireAdminPage();
  await connectDb();
  const users = await User.find().sort({ createdAt: -1 }).limit(100).lean();
  const keys = await ApiKey.aggregate<{ _id: unknown; count: number }>([
    { $match: { revokedAt: null } },
    { $group: { _id: "$userId", count: { $sum: 1 } } },
  ]);
  const keyCount = new Map(keys.map((row) => [String(row._id), row.count]));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Accounts</p>
        <h1 className="font-display mt-2 text-4xl">Users</h1>
      </div>
      <table className="w-full text-left text-sm">
        <thead className="text-xs uppercase tracking-[0.12em] text-muted">
          <tr>
            <th className="py-2">Email</th>
            <th>Role</th>
            <th>Credits</th>
            <th>Keys</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={String(user._id)} className="border-t border-line">
              <td className="py-2">{user.email}</td>
              <td>{user.role === "admin" ? "admin" : "user"}</td>
              <td>{user.creditBalance ?? 0}</td>
              <td>{keyCount.get(String(user._id)) ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
