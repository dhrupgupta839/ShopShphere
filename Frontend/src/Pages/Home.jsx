import { FaShoppingCart, FaSearch, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="flex items-center justify-between bg-white px-8 py-4 shadow-sm">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          TechCart
        </h1>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link to="/" href="/" className="font-medium text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link to="/product" className="font-medium text-gray-700 hover:text-blue-600">
            Products
          </Link>

          <Link href="/about" className="font-medium text-gray-700 hover:text-blue-600">
            About
          </Link>
        </div>

        {/* Search */}
        <div className="hidden items-center rounded-lg bg-gray-100 px-4 py-2 md:flex">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            className="ml-2 bg-transparent outline-none"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <FaUser className="cursor-pointer text-xl text-gray-700 hover:text-blue-600" />

          <div className="relative cursor-pointer">
            <FaShoppingCart className="text-xl text-gray-700 hover:text-blue-600" />
            <span className="absolute -right-2 -top-2 rounded-full bg-red-500 px-1.5 text-xs text-white">
              0
            </span>
          </div>

          <button className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700">
            <Link to="/Login">Login</Link>
          </button>
          <button className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700">
            <Link to="/Register">Register</Link>
          </button>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="px-8 py-24 text-center">
        <h2 className="text-5xl font-bold text-gray-900">
          Welcome to <span className="text-blue-600">TechCart</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-lg text-gray-600">
          Discover amazing Tech products at the best prices.
          Shop your favourite products with ease.
        </p>

        <button className="mt-8 rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700">
          Explore Products
        </button>
      </section>

    </div>
  );
};

export default Home;
