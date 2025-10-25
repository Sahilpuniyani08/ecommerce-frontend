import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Heading from "../components/common/Heading";
import ShopCardSkeleton from "../components/skeletons/ShopCardSkeleton";
import ShopCard from "../components/shop/ShopCard";
import CustomSelect from "../components/common/CustomSelect";
import SearchInput from "../components/common/SearchInput";
import { getProducts } from "../features/products/productsThunks";
import { emptyCart } from "../assets/images";

const Shop = () => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [sortBy, setSortBy] = useState("");

  // Store all products once to extract categories
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    if (products.length > 0 && allProducts.length === 0) {
      setAllProducts(products);
    }
  }, [products, allProducts.length]);

  // Extract unique categories from allProducts
  const categories = useMemo(() => {
    return [...new Set(allProducts.map((p) => p.category))];
  }, [allProducts]);

  // Fetch products with filters
  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    if (priceRange) {
      const [min, max] = priceRange.split("-");
      params.minPrice = min;
      params.maxPrice = max;
    }

    dispatch(getProducts(params));
  }, [dispatch, search, category, priceRange]);

  // Frontend sort
  const sortedProducts = useMemo(() => {
    if (!sortBy) return products;
    let sorted = [...products];
    if (sortBy === "nameAsc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "nameDesc") sorted.sort((a, b) => b.name.localeCompare(a.name));
    if (sortBy === "priceAsc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "priceDesc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [products, sortBy]);

  return (
    <section className="mt-10 flex flex-col gap-5 px-3 md:px-10">
      <Heading text={"All Products"} />

      {/* Filters & search */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-5 w-full">
        <SearchInput value={search} onChange={setSearch} placeholder="Search products..." />

        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          {/* Category */}
          <CustomSelect
            value={category}
            options={[
              { label: "All Categories", value: "" },
              ...categories.map((c) => ({ label: c, value: c })),
            ]}
            onChange={setCategory}
          />

          {/* Price Range */}
          <CustomSelect
            value={priceRange}
            options={[
              { label: "All Prices", value: "" },
              { label: "0 - 1000", value: "0-1000" },
              { label: "1000 - 5000", value: "1000-5000" },
              { label: "5000 - 10000", value: "5000-10000" },
              { label: "10000 - 50000", value: "10000-50000" },
            ]}
            onChange={setPriceRange}
          />

          {/* SortBy (frontend) */}
          <CustomSelect
            value={sortBy}
            options={[
              { label: "Default", value: "" },
              { label: "Name Asc", value: "nameAsc" },
              { label: "Name Desc", value: "nameDesc" },
              { label: "Price Asc", value: "priceAsc" },
              { label: "Price Desc", value: "priceDesc" },
            ]}
            onChange={setSortBy}
          />
        </div>
      </div>

      {/* Products */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 mt-5">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ShopCardSkeleton key={idx} idx={idx} />
          ))}
        </div>
      ) : error ? (
        <p className="text-center text-red-500 mt-5">{error}</p>
      ) : (

        sortedProducts.length == 0 ? (
          <div className="flex flex-col items-center justify-center text-textPrimary font-semibold text-lg">
            <img src={emptyCart} alt="empty-cart" className="w-[30vw]" />
            <p className="text-textPrimary font-semibold text-lg md:text:2xl">
              No Products Found!
            </p>
          </div>
        )
          :
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 mt-5">
            {

              sortedProducts.map((product, idx) => (
                <ShopCard key={product._id} product={product} idx={idx} />
              ))
            }
          </div>
      )}
    </section>
  );
};

export default Shop;
