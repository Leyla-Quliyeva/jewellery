import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  useCreateProductMutation,
  useGetProductsQuery,
} from "@/services/productsApi";

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("/images/products/");
  const [previewSrc, setPreviewSrc] = useState("");
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const value = image.trim();
      setPreviewError(false);
      setPreviewSrc(
        /\.(jpe?g|png|webp|avif|gif|svg)$/i.test(value) ? value : "",
      );
    }, 600);

    return () => clearTimeout(timer);
  }, [image]);

  const { data: products } = useGetProductsQuery();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const navigate = useNavigate();

  const categories = Array.from(
    new Set(products?.map((product) => product.category) ?? []),
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const priceNumber = Number(price);

    if (!name.trim() || !category.trim() || !image.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    if (price === "" || Number.isNaN(priceNumber) || priceNumber < 0) {
      toast.error("Please enter a valid price");
      return;
    }
    if (!image.startsWith("/")) {
      toast.error("Image path must start with /");
      return;
    }

    try {
      await createProduct({
        name: name.trim(),
        category: category.trim(),
        price: priceNumber,
        image: image.trim(),
      }).unwrap();

      toast.success("Product added");
      navigate("/admin/products");
    } catch (err) {
      const message =
        (err as { data?: { message?: string } }).data?.message ??
        "Something went wrong";
      toast.error(message);
    }
  };

  return (
    <div>
      <h1 className="mt-2 text-center text-2xl font-bold text-slate-900 md:mt-10">
        Add product
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-6 max-w-lg space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6 md:mt-10"
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />

        <input
          type="text"
          list="categories"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputClass}
        />
        <datalist id="categories">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>

        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className={inputClass}
        />

        <input
          type="text"
          placeholder="/images/products/example.jpg"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className={inputClass}
        />

        {previewSrc &&
          (previewError ? (
            <p className="text-sm text-red-500">Image not found at this path</p>
          ) : (
            <img
              src={previewSrc}
              alt="Preview"
              className="h-32 w-32 rounded object-cover"
              onError={() => setPreviewError(true)}
            />
          ))}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 cursor-pointer rounded-md bg-orange-500 py-2 font-medium text-white hover:bg-orange-600 disabled:opacity-60"
          >
            {isLoading ? "Please wait..." : "Add product"}
          </button>
          <Link
            to="/admin/products"
            className="cursor-pointer rounded-md bg-orange-500 px-4 py-2 text-center font-medium text-white hover:bg-orange-600"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
