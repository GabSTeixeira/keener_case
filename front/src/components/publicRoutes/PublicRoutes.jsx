import { Outlet, Navigate } from "react-router-dom"

const ProtectedRoutes = ({ isLoggedIn }) => {
    return isLoggedIn ? <Navigate to="/products" /> : <Outlet />
}

export default ProtectedRoutes
