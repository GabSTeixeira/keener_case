import { useState } from "react"
import Navbar from "../navBar/NavBar"
import { Outlet } from "react-router-dom"

const Layout = () => {
    const [search, setSearch] = useState("")

    const handleSearch = (query) => {
        setSearch(query)
    }

    return (
        <>
            <Navbar onSearch={handleSearch} />
            <Outlet context={search} />
        </>
    )
}

export default Layout
