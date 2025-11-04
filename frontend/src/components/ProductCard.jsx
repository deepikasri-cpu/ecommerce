export default function ProductCard({ product }) {
  return (
    <div className="p-4 border rounded-lg shadow bg-white">
      <img
        src={product.image_url || "https://via.placeholder.com/150"}
        alt={product.name}
        className="w-full h-48 object-cover rounded"
      />
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-600">{product.description}</p>
      <p className="text-gray-900 font-bold mt-2">
        ₹{product.discounted_price}{" "}
        <span className="text-gray-500 line-through">₹{product.mrp}</span>
      </p>
    </div>
  );
}
