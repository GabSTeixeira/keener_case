import { Routes, Route } from "react-router-dom"
import { useContext } from "react"
import Login from "../pages/login/Login"
import Register from "../pages/register/Register"
import Products from "../pages/products/Products"
import ProductLogs from "../pages/productLogs/ProductLogs"
import NotFound from "../pages/notFound/NotFound"
import AuthContext from "../context/AuthProvider"
import ProtectedRoutes from "../components/protectedRoutes/ProtectedRoutes"
import PublicRoutes from "../components/publicRoutes/PublicRoutes"
import PersistLogin from "../components/persistLogin/PersistLogin"
import Layout from "../components/layout/Layout"
import CreateProduct from "../pages/createProduct/CreateProduct"
import UpdateProductStock from "../pages/updateProductStock/UpdateProductStock"

const Router = () => {
    const { auth } = useContext(AuthContext)

    return (
        <Routes>
            <Route element={<PersistLogin />}>
                <Route element={<PublicRoutes isLoggedIn={auth.isLoggedIn} />}>
                    <Route path='/' element={<Login />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/register' element={<Register />} />
                </Route>
                <Route element={<ProtectedRoutes isLoggedIn={auth.isLoggedIn} />}>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Products />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/product-logs" element={<ProductLogs />} />
                        <Route path="/product-register" element={<CreateProduct />} />
                        <Route path="/product/:id/update-stock" element={<UpdateProductStock />} />
                    </Route>
                </Route>
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes >
    )
}

export default Router
