import { useState } from "react"
import Navbar from "./components/Navbar"
import Filters from "./components/Filters"
import ProductGrid from "./components/ProductGrid.jsx"
import productsData from "./data/product"
import Footer from "./components/Footer"

export default function App() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("")

  let products = productsData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  if (category !== "All") {
    products = products.filter((p) => p.category === category)
  }

  if (sort === "priceLow") products.sort((a, b) => a.price - b.price)
  if (sort === "priceHigh") products.sort((a, b) => b.price - a.price)
  if (sort === "rating") products.sort((a, b) => b.rating - a.rating)

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <h2 className="text-2xl font-semibold text-center mt-4" id="home">Our Products</h2>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Filters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
        />
        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="text-center py-20">
            <p className="text-xl font-semibold text-gray-600">
              No products found
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Try searching with a different keyword
            </p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
