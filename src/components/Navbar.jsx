import { useAuth } from "../context/AuthContext"

function Navbar({ isNightMode }) {
  const { user, logout } = useAuth()

    return (
  
      <nav className="flex justify-between items-center px-10 py-6 relative z-10">
  
            <h1 className={`text-3xl font-bold ${
            isNightMode
                ? "text-purple-400"
                : "text-cyan-700"
            }`}>
          BARAva
        </h1>
  
        <div className="flex items-center gap-6 text-gray-300">

          <p className="text-sm text-gray-400">
            {user?.email}
          </p>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl transition"
          >
            Logout
          </button>

          </div>
  
      </nav>
  
    )
  
  }
  
  export default Navbar