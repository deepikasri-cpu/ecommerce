import { useEffect, useState } from "react";
import { fetchCategories } from "../api";
import CategoryCard from "../components/CategoryCard";
import Pagination from "../components/Pagination";

const CategoryPage = () => {
  const [categoriesData, setCategoriesData] = useState({ categories: [], totalPages: 1 });
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch categories data
  useEffect(() => {
    const getCategoriesData = async () => {
      const data = await fetchCategories(page, searchQuery);
      setCategoriesData(data);
    };
    getCategoriesData();
  }, [page, searchQuery]);

  // Handle Search Query change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Categories</h1>
      <div className="mb-4">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search categories..."
          className="border p-2 rounded"
        />
        <button
          onClick={() => setSearchQuery(searchQuery)}
          className="bg-blue-500 text-white px-4 py-2 rounded ml-2"
        >
          Search
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categoriesData.categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
      <Pagination page={page} totalPages={categoriesData.totalPages} onPageChange={setPage} />
    </div>
  );
};

export default CategoryPage;
