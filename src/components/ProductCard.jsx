function ProductCard({ product }) {
    return (
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
            <img
                src={product.image}
                alt={product.name}
                className="rounded-lg mb-4 w-full h-60 object-cover"
            />
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-500">{product.category}</p>

            <div className="flex justify-between items-center mt-2">
                <span className="font-bold text-indigo-600">Rs {product.price}</span>
                <span className="text-sm">⭐ {product.rating}</span>
            </div>

            <button
                onClick={() => console.log(product.name)}
                className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
            >
                Add to Cart
            </button>
        </div>
    );
}
export default ProductCard