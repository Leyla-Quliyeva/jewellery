import { useGetUsersQuery } from "@/services/usersApi";
import { QuarterRing } from "@/components/quarter-ring";

const AdminUsers = () => {
  const {
    data: users,
    isLoading,
    isError,
  } = useGetUsersQuery(undefined, { refetchOnMountOrArgChange: true });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20">
        <QuarterRing className="size-13" />
        <p>Loading...</p>
      </div>
    );
  }

  if (isError)
    return (
      <p className="py-20 text-center text-red-500">Could not load users.</p>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">
        Users{" "}
        <span className="text-base font-normal text-slate-500">
          ({users?.length ?? 0})
        </span>
      </h1>

      <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-orange-50 text-xs uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Registered</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user, index) => (
              <tr key={user.id} className="border-t border-slate-200">
                <td className="px-4 py-3 text-slate-500">{index + 1}</td>
                <td className="px-4 py-3 font-medium">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      user.role === "admin"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;