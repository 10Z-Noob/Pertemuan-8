import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  const linkClass = (path) =>
    `hover:text-blue-500 transition ${
      location.pathname === path
        ? 'font-semibold text-sky-700'
        : 'text-gray-700'
    }`

  return (
    <nav className="bg-white shadow-md">
      <div className="p-5 mx-auto py-2 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          My<span className="text-sky-700">Portfolio</span>
        </h1>

        <div className="flex gap-6 items-center">
          <Link to="/" className={linkClass('/')}>Home</Link>
          <Link to="/projects" className={linkClass('/projects')}>Projects</Link>
          <Link
            to="/contact"
            className="px-3 py-2 bg-sky-700 text-white rounded-3xl hover:bg-sky-800 transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}
