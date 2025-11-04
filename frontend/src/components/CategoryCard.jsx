import { useNavigate } from "react-router-dom";

export default function CategoryCard({ category }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/products/${category.id}`)}
      className="p-4 border rounded-lg shadow hover:shadow-lg cursor-pointer bg-white"
    >
      <h2 className="text-lg font-semibold">{category.name}</h2>
      <p className="text-gray-600">{category.description}</p>
    </div>
  );
}
