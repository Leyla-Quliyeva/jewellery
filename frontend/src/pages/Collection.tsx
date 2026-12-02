import { assets } from "@/assets/assets";
import CollectionFilters from "@/components/CollectionFilters";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import ProductGrid from "@/components/ProductGrid";
import { useState } from "react";

const Collection = () => {
  const [showFilters, setShowFilters] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item != category)
        : [...prev, category],
    );
  };

  const handlePriceChange = (price: string) => {
    setSelectedPrices((prev) =>
      prev.includes(price)
        ? prev.filter((item) => item != price)
        : [...prev, price],
    );
  };

  return (
    <>
      <div className="w-full">
        <div className="relative urbanist text-white">
          <img
            className="w-full h-48 sm:h-64 md:h-80 object-cover"
            src={assets.about}
            alt="about"
          />
          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 sm:gap-3 px-4 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold tracking-wider">
              Our Collection
            </h1>
            <p className="text-sm sm:text-lg md:text-xl font-normal tracking-wide max-w-xl">
              Discover our elegant collection of timeless jewelry.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col px-10 py-10 lg:flex-row gap-6 lg:gap-10">
        {showFilters && (
          <div className="w-full lg:w-auto lg:shrink-0">
            <CollectionFilters
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              selectedPrices={selectedPrices}
              onPriceChange={handlePriceChange}
            />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <ProductGrid
            selectedCategories={selectedCategories}
            selectedPrices={selectedPrices}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
          />
        </div>
      </div>

      <Newsletter />
      <Footer />
    </>
  );
};

export default Collection;
