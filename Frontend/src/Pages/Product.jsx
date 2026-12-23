
const Products = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 2499,
      category: "Audio",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 3999,
      category: "Wearables",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Gaming Keyboard",
      price: 1999,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 2999,
      category: "Audio",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-10">

      <h1 className="text-3xl font-bold text-gray-900">
        Explore Gadgets
      </h1>

      <p className="mt-2 text-gray-500">
        Discover the latest technology products.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

        {products.map((product) => (
          <div
            key={product.id}
            className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-52 w-full object-cover"
            />

            <div className="p-5">
              <p className="text-sm text-blue-600">
                {product.category}
              </p>

              <h2 className="mt-2 text-lg font-semibold">
                {product.name}
              </h2>

              <p className="mt-2 text-xl font-bold">
                ₹{product.price}
              </p>

              <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Products;
