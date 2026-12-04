import { Link } from "react-router-dom";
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
      <div className="flex flex-col items-center justify-center mt-15 gap-3">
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
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          Users{" "}
          <span className="text-base font-normal text-gray-500">
            ({users?.length ?? 0})
          </span>
        </h1>
        <Link to="/admin" className="text-sm text-orange-500 underline">
          Back to dashboard
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Registered</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user, index) => (
              <tr key={user.id} className="border-t">
                <td className="p-3 text-gray-500">{index + 1}</td>
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      user.role === "admin"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="p-3">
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
