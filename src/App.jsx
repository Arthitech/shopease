
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Contact from "./components/Contact";

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [showContact, setShowContact] = useState(false);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch products");
                }
                return res.json();
            })
            .then((data) => {
                setProducts(data.products);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const filteredProducts = products.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    function addToCart(product) {
        setCart((previousCart) => [...previousCart, product]);
    }

    function removeFromCart(index) {
        setCart((previousCart) =>
            previousCart.filter((item, i) => i !== index)
        );
    }

    const totalPrice = cart.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <div className="min-h-screen bg-gray-50">

            <Navbar
                onHomeClick={() => {
                    setShowContact(false);
                    setShowCart(false);
                }}
                onContactClick={() => {
                    setShowContact(true);
                    setShowCart(false);
                }}
            />

            {showContact ? (
                <Contact />
            ) : (
                <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">
                                {showCart ? "My Shopping Cart" : "Explore Products"}
                            </h1>

                            <p className="text-gray-500 mt-1">
                                {showCart
                                    ? "Manage your shopping items"
                                    : "Find your favourite products"}
                            </p>
                        </div>

                        <button
                            onClick={() => setShowCart(!showCart)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition"
                        >
                            {showCart
                                ? "Continue Shopping"
                                : `My Cart (${cart.length})`}
                        </button>
                    </div>

                    {showCart ? (
                        <div className="bg-white rounded-xl shadow-sm p-5 sm:p-8">

                            {cart.length === 0 ? (
                                <div className="text-center py-16">
                                    <h2 className="text-2xl font-bold text-gray-700">
                                        Your cart is empty
                                    </h2>

                                    <p className="text-gray-500 mt-2">
                                        Add some products to get started.
                                    </p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                                    <div className="lg:col-span-2 space-y-4">
                                        {cart.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border rounded-lg p-4"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <img
                                                        src={item.thumbnail}
                                                        alt={item.title}
                                                        className="w-20 h-20 object-contain"
                                                    />

                                                    <div>
                                                        <h3 className="font-semibold text-gray-800">
                                                            {item.title}
                                                        </h3>

                                                        <p className="text-blue-600 font-bold mt-2">
                                                            ${item.price}
                                                        </p>
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => removeFromCart(index)}
                                                    className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg font-medium"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="bg-gray-50 rounded-xl p-6 h-fit">
                                        <h2 className="text-xl font-bold mb-5">
                                            Order Summary
                                        </h2>

                                        <div className="flex justify-between mb-4 text-gray-600">
                                            <span>Items</span>
                                            <span>{cart.length}</span>
                                        </div>

                                        <div className="border-t pt-4 flex justify-between font-bold text-lg">
                                            <span>Total</span>

                                            <span className="text-blue-600">
                                                ${totalPrice.toFixed(2)}
                                            </span>
                                        </div>

                                        <button
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-6 font-semibold"
                                            onClick={() => alert("Checkout feature coming soon!")}
                                        >
                                            Proceed to Checkout
                                        </button>
                                    </div>

                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="mb-8">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                                />
                            </div>

                            {loading ? (
                                <p className="text-center text-xl py-16">
                                    Loading Products...
                                </p>
                            ) : error ? (
                                <p className="text-center text-red-500 py-16">
                                    {error}
                                </p>
                            ) : filteredProducts.length === 0 ? (
                                <p className="text-center text-gray-500 py-16">
                                    No Products Found
                                </p>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {filteredProducts.map((item) => (
                                        <ProductCard
                                            item={item}
                                            key={item.id}
                                            addToCart={addToCart}
                                        />
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                </main>
            )}

        </div>
    );
}

export default App;
