
function Navbar({ onHomeClick, onContactClick }) {
    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

                <h1
                    onClick={onHomeClick}
                    className="text-2xl font-bold text-blue-600 cursor-pointer"
                >
                    ShopEase
                </h1>

                <div className="flex gap-6 text-gray-600 font-medium">
                    <button
                        onClick={onHomeClick}
                        className="hover:text-blue-600"
                    >
                        Home
                    </button>

                    <button
                        onClick={onHomeClick}
                        className="hover:text-blue-600"
                    >
                        Products
                    </button>

                    <button
                        onClick={onContactClick}
                        className="hover:text-blue-600"
                    >
                        Contact
                    </button>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
