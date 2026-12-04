
function ProductCard({ item, addToCart }) {
    return (
        <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="bg-gray-50 p-4">
                <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-48 object-contain"
                />
            </div>

            <div className="p-5">
                <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">
                    {item.category}
                </p>

                <h2 className="text-lg font-bold text-gray-800 mt-2 line-clamp-2 min-h-14">
                    {item.title}
                </h2>

                <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-bold text-gray-900">
                        ${item.price}
                    </p>

                    <p className="text-sm text-yellow-600">
                        ★ {item.rating}
                    </p>
                </div>

                <button
                    onClick={() => addToCart(item)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-5 font-semibold transition"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
