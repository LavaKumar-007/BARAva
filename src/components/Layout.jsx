import Navbar from "./Navbar"
import { Outlet } from "react-router-dom"

function Layout({ isNightMode }) {
  return (
    <div className="min-h-screen">
      
      <Navbar isNightMode={isNightMode} />

      <main className="px-6 py-6">
        <Outlet />
      </main>

    </div>
  )
}

export default Layout