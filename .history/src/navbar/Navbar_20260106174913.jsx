import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-xl font-bold text-blue-600">
            FakeStore
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 font-medium">
            <a href="#" className="hover:text-blue-600 transition">
              Products
            </a>
            <a href="#" className="hover:text-blue-600 transition">
              Categories
            </a>
            <a href="#" className="hover:text-blue-600 transition">
              About
            </a>
          </div>

          {/* CTA */}
          <button className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Login
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <a className="block px-4 py-3 hover:bg-gray-100">Products</a>
          <a className="block px-4 py-3 hover:bg-gray-100">Categories</a>
          <a className="block px-4 py-3 hover:bg-gray-100">About</a>
          <button className="w-full text-left px-4 py-3 text-blue-600 font-medium">
            Login
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
