import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProducts } from "../api"; // Importing the API call
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

const ProductPage = () => {
  const { id } = useParams(); // Get category ID from URL
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const getProducts = async () => {
      const data = await fetchProducts(id, page, searchQuery);
      setProducts(data);
    };
    getProducts();
  }, [id, page, searchQuery]);

  return (
    <div>
      <h1>Products</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.products && products.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination page={page} totalPages={products.totalPages} onPageChange={setPage} />
    </div>
  );
};

export default ProductPage;
