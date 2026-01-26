import { useState } from "react";

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-indigo-600 text-white shadow">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold">Urban Store</h1>

                <ul className="hidden md:flex gap-6 items-center">
                    <li className="hover:text-gray-200 cursor-pointer"><a href="#home">Home</a></li>
                    <li className="hover:text-gray-200 cursor-pointer">About</li>
                    <li className="hover:text-gray-200 cursor-pointer">Contact</li>

                    <li className="border-l border-indigo-400 h-6 mx-2"></li>

                    <li className="hover:text-gray-200 cursor-pointer">Login</li>
                    <li>
                        <button className="bg-white text-indigo-600 px-4 py-1.5 rounded-lg font-medium hover:bg-gray-100">
                            Sign Up
                        </button>
                    </li>
                </ul>

                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>
            </div>
            {open && (
                <div className="md:hidden bg-indigo-700 px-6 py-4 space-y-3">
                    <p className="hover:text-gray-200">Home</p>
                    <p className="hover:text-gray-200">About</p>
                    <p className="hover:text-gray-200">Contact</p>
                    <p className="hover:text-gray-200">Login</p>
                    <button className="w-full bg-white text-indigo-600 py-2 rounded-lg font-medium">
                        Sign Up
                    </button>
                </div>
            )}
        </nav>
    );
}
export default Navbar