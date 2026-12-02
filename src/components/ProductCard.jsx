
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="block bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-4"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-52 object-contain rounded-xl bg-slate-50"
      />

      <h3 className="mt-4 text-lg font-bold text-slate-800">
        {product.title}
      </h3>

      <p className="mt-2 text-sm text-slate-500 line-clamp-2">
        {product.description}
      </p>

      <div className="flex items-center justify-between mt-4">
        <span className="text-xl font-bold text-indigo-600">
          ${product.price}
        </span>

        <span className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
          View Details
        </span>
      </div>
    </Link>
  )
}

export default ProductCard
