import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" onError={(e) => {
    e.target.src = "https://via.placeholder.com/300/cccccc/666666?text=Image+Not+Loaded";
  }} />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{product.desc}</p>
        <p className="text-blue-600 font-bold text-lg mt-2">${product.price}</p>
        <Link
          to={`/product/${product.id}`}
          className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}