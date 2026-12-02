
import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import { getProducts } from './services/api.js'
import { Routes, Route } from 'react-router-dom'
import ProductDetails from './pages/ProductDetails.jsx'


function App() {
const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [search, setSearch] = useState('')
  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts()
        setProducts(data.products)
      } catch (error) {
        console.error('Error loading products:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])
   
return (
  <Routes>
    <Route
      path="/"
      element={
        <div className="min-h-screen bg-slate-100">
          <Header />

          <main className="max-w-7xl mx-auto px-6 py-12">
            <h2 className="text-4xl font-bold text-slate-900">
              Welcome to Noo Store!
            </h2>

            <p className="mt-4 text-slate-600">
              Discover amazing products at great prices.
            </p>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mt-8 w-full max-w-md px-5 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <h2 className="text-2xl font-bold mt-12 mb-6">
              Our Products
            </h2>

            {loading ? (
              <p>Loading products...</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products
                  .filter((product) =>
                    product.title.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
              </div>
            )}
          </main>
        </div>
      }
    />

    <Route
      path="/products/:id"
      element={<ProductDetails />}
    />
  </Routes>
)
}

export default App
