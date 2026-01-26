import { useState } from "react";
import Navbar from "./components/Navbar";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid.jsx";
import productsData from "./data/product";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  let products = productsData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "All") {
    products = products.filter((p) => p.category === category);
  }

  if (sort === "priceLow") products.sort((a, b) => a.price - b.price);
  if (sort === "priceHigh") products.sort((a, b) => b.price - a.price);
  if (sort === "rating") products.sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Filters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
        />
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
