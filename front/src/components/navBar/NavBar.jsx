import styles from "./NavBar.module.css"
import { Link } from "react-router-dom"
import useLogout from "../../hooks/useLogout"

const Navbar = ({ onSearch }) => {
    const logout = useLogout()

    return (
        <header className={styles.navBarContainer}>
            <div className={styles.leftContainer}>
                <h1>
                    <Link to={"/products"} className={styles.titleLink}>
                        Keener
                    </Link>
                </h1>
            </div>

            <div className={styles.centerContainer}>
                <input
                    type="text"
                    placeholder="Buscar..."
                    className={styles.searchInput}
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>

            <div className={styles.rightContainer}>
                <nav className={styles.linksContainer}>
                    <Link to="/products">Produtos</Link>
                    <Link to="/product-logs">Registros</Link>
                </nav>
                <button
                    className={`${styles.btn} ${styles.btnSecondary}`}
                    onClick={logout}>
                    Sair
                </button>
            </div>
        </header>
    )
}

export default Navbar
