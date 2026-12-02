
function Header() {
  return (
    <header className="bg-slate-950 text-white px-8 py-5 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-indigo-400">
        Noo Store
      </h1>

      <nav className="flex gap-6 text-sm">
        <a href="#" className="hover:text-indigo-400">Home</a>
        <a href="#" className="hover:text-indigo-400">Products</a>
        <a href="#" className="hover:text-indigo-400">Categories</a>
      </nav>

      <button className="bg-indigo-600 px-5 py-2 rounded-lg hover:bg-indigo-500">
        Cart 🛒
      </button>
    </header>
  )
}

export default Header
