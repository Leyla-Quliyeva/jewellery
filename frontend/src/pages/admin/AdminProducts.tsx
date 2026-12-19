import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  useDeleteProductMutation,
  useGetProductsQuery,
} from "@/services/productsApi";
import { QuarterRing } from "@/components/quarter-ring";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const AdminProducts = () => {
  const { data: products, isLoading, isError } = useGetProductsQuery();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const handleDelete = async () => {
    if (!productToDelete) return;

    try {
      await deleteProduct(productToDelete.id).unwrap();
      toast.success("Product deleted");
    } catch (err) {
      const message =
        (err as { data?: { message?: string } }).data?.message ??
        "Something went wrong";
      toast.error(message);
    } finally {
      setDeleteOpen(false);
    }
  };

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
      <p className="py-20 text-center text-red-500">Could not load products.</p>
    );

  return (
    <div className="urbanist tracking-wider">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">
          Products{" "}
          <span className="text-base font-normal text-slate-500">
            ({products?.length ?? 0})
          </span>
        </h1>
        <Link
          to="/admin/products/new"
          className="rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white"
        >
          Add product
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-md">
        <table className="w-full text-left text-sm">
          <thead className="bg-orange-50 text-xs uppercase text-slate-600">
            <tr>
              <th className="hidden px-4 py-3 sm:table-cell">#</th>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Name</th>
              <th className="hidden px-4 py-3 sm:table-cell">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product, index) => (
              <tr key={product.id} className="border-t border-slate-200">
                <td className="hidden px-4 py-3 text-slate-500 sm:table-cell">
                  {index + 1}
                </td>
                <td className="px-4 py-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-12 w-12 rounded object-cover"
                  />
                </td>
                <td className="px-4 py-3 font-medium">{product.name}</td>
                <td className="hidden px-4 py-3 capitalize sm:table-cell">
                  {product.category}
                </td>
                <td className="px-4 py-3">${product.price}</td>

                <td className="px-4 py-3">
                  <div className="flex flex-col items-end gap-2 sm:flex-row sm:justify-end">
                    <Link
                      to={`/admin/products/${product.id}/edit`}
                      className="cursor-pointer rounded-md border px-3 py-1 text-center transition-all duration-300 ease-in-out hover:bg-orange-500 hover:text-white"
                    >
                      Edit
                    </Link>
                    
                    <button
                      onClick={() => {
                        setProductToDelete({
                          id: product.id,
                          name: product.name,
                        });
                        setDeleteOpen(true);
                      }}
                      disabled={isDeleting}
                      className="cursor-pointer rounded-md border px-3 py-1 transition-all duration-300 ease-in-out hover:bg-orange-500 hover:text-white disabled:opacity-60"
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

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="urbanist">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete product?</AlertDialogTitle>
            <AlertDialogDescription>
              "{productToDelete?.name}" will be permanently deleted. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="cursor-pointer bg-orange-500 text-white hover:bg-orange-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminProducts;
