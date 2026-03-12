import { Link, useNavigate} from "react-router-dom"

export default function Layout({ children }) {

    const navigate = useNavigate()

    const handleLogout = () => {
      localStorage.removeItem("token")
      navigate("/login")
    }

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-6">

        <h2 className="text-2xl font-bold mb-8">
          Exchange SaaS
        </h2>

        <nav className="flex flex-col gap-4">

        <Link to="/" className="hover:text-gray-300">
            Dashboard
        </Link>

        <Link to="/clients" className="hover:text-gray-300">
            Clients
        </Link>

        <Link to="/transactions" className="hover:text-gray-300">
            Transactions
        </Link>
        <Link to="/reports">
            Reports
        </Link>
        <button
            onClick={handleLogout}
            className="mt-8 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
        >
            Logout
        </button>

        </nav>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {children}

      </div>

    </div>

  )

}

