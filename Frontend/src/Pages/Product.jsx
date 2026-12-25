import { useEffect, useState } from 'react'
import axios from 'axios'
import Productcart from '../components/ProductCart'

const Products = () => {

  const [product, setProduct] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/products/getAllProduct"
        );
        setProduct(response.data.products);
      } catch (error) {
        console.log(error);
        setError("failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();

  }, []);

  if (loading) {
    return <h2 className="p-10 text-xl">Loading products...</h2>;
  }

  if (error) {
    return <h2 className="p-10 text-red-600">{error}</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-10">

      <h1 className="text-3xl font-bold text-gray-900 ">
        Explore Gadgets
      </h1>

      <p className="mt-2 text-gray-500">
        Discover the latest technology products.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

        {product.map((product) => (
          <Productcart
            key={product._id}
            product={product} />
        ))}

      </div>
      {product.length === 0 && (
        <p className="mt-10 text-gray-500">
          No products available.
        </p>
      )}
    </div>
  );
};

export default Products;
