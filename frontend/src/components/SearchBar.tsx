import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useGetProductsQuery } from "@/services/productsApi";

type Props = {
  onClose: () => void;
};

const SearchBar = ({ onClose }: Props) => {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const { data: products = [], isLoading } = useGetProductsQuery();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 8);
  }, [products, deferredQuery]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] flex items-center gap-3 bg-white px-4 py-3 sm:contents">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="min-w-0 flex-1 urbanist sm:mx-4"
        >
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full border rounded-lg border-gray-200 bg-white/60 px-4 py-3 text-base font-medium outline-none "
          />
        </form>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="cursor-pointer p-7 sm:hidden"
        >
          <X className="h-6 w-6 text-orange-500" />
        </button>
      </div>

      {deferredQuery.trim() && (
        <div className="urbanist fixed left-4 right-4 top-[4.5rem] z-[100] max-h-[75vh] overflow-y-auto border border-gray-200 bg-white px-6 py-6 shadow-xl sm:left-8 sm:right-8 sm:top-24 md:left-16 md:right-16 md:px-8">
          <h3 className="border-b border-gray-300 pb-3 text-lg font-semibold">
            Products
          </h3>

          {results.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              {isLoading
                ? "Loading..."
                : `No products found for "${deferredQuery}".`}
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
              {results.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  onClick={onClose}
                  className="group text-center"
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={p.image}
                      alt={p.name}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-sm leading-6 transition-colors group-hover:text-orange-500">
                    {p.name}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default SearchBar;
