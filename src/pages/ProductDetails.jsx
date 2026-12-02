
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../services/api.js'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await getProductById(id)
        setProduct(data)
      } catch (error) {
        console.error('Error loading product:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  if (loading) {
    return <p className="p-10">Loading product...</p>
  }

  if (!product) {
    return <p className="p-10">Product not found!</p>
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl p-8 grid md:grid-cols-2 gap-8">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-80 object-contain bg-slate-50 rounded-xl"
        />

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {product.title}
          </h1>

          <p className="mt-4 text-slate-600">
            {product.description}
          </p>

          <p className="mt-5 text-2xl font-bold text-indigo-600">
            ${product.price}
          </p>

          <p className="mt-3 text-slate-600">
            Brand: {product.brand || 'Not specified'}
          </p>

          <p className="mt-2 text-slate-600">
            Category: {product.category}
          </p>

          <p className="mt-2 text-slate-600">
            Rating: ⭐ {product.rating}
          </p>

          <p className="mt-2 text-slate-600">
            Stock: {product.stock}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
