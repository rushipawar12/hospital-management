import { Link, NavLink } from 'react-router-dom'

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link to="/" className="no-underline">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-indigo-600 text-white font-bold">H</span>
              <h1 className="m-0 text-xl font-semibold text-gray-900">Hospital Management</h1>
            </div>
          </Link>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/" end className={({ isActive }) => `rounded px-2 py-1 hover:text-indigo-600 ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700'}`}>Dashboard</NavLink>
            <NavLink to="/patients" className={({ isActive }) => `rounded px-2 py-1 hover:text-indigo-600 ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700'}`}>Patients</NavLink>
            <NavLink to="/doctors" className={({ isActive }) => `rounded px-2 py-1 hover:text-indigo-600 ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700'}`}>Doctors</NavLink>
            <NavLink to="/appointments" className={({ isActive }) => `rounded px-2 py-1 hover:text-indigo-600 ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700'}`}>Appointments</NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        {children}
      </main>
      <footer className="mt-8 border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-gray-500">
          © {new Date().getFullYear()} Hospital Management
        </div>
      </footer>
    </div>
  )
}

export default Layout


