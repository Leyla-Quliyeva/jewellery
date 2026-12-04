import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  useDeleteProductMutation,
  useGetProductsQuery,
} from "@/services/productsApi";
import { QuarterRing } from "@/components/quarter-ring";

const AdminProducts = () => {
  const { data: products, isLoading, isError } = useGetProductsQuery();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}"?`)) return;

    try {
      await deleteProduct(id).unwrap();
      toast.success("Product deleted");
    } catch (err) {
      const message =
        (err as { data?: { message?: string } }).data?.message ??
        "Something went wrong";
      toast.error(message);
    }
  };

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
      <p className="py-20 text-center text-red-500">Could not load products.</p>
    );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          Products{" "}
          <span className="text-base font-normal text-gray-500">
            ({products?.length ?? 0})
          </span>
        </h1>{" "}
        <Link to="/admin" className="text-sm text-orange-500 underline">
          Back to dashboard
        </Link>
        <Link
          to="/admin/products/new"
          className="rounded-md bg-orange-500 px-3 py-1.5 text-sm text-white"
        >
          Add product
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product, index) => (
              <tr key={product.id} className="border-t">
                <td className="p-3 text-gray-500">{index + 1}</td>
                <td className="p-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-12 w-12 rounded object-cover"
                  />
                </td>
                <td className="p-3">{product.name}</td>
                <td className="p-3 capitalize">{product.category}</td>
                <td className="p-3">${product.price}</td>

                <td className="p-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/admin/products/${product.id}/edit`}
                      className="rounded-md border px-3 py-1 hover:bg-gray-50"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id, product.name)}
                      disabled={isDeleting}
                      className="rounded-md border border-red-300 px-3 py-1 text-red-500 hover:bg-red-50 disabled:opacity-60"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
