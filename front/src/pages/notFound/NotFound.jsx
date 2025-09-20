import styles from "./NotFound.module.css"
import { useNavigate } from "react-router-dom"

const NotFound = () => {
    const navigate = useNavigate()

    return (
        <main className={`${styles.notFoundContainer} ${styles.fadeIn}`}>
            <div className={styles.notFoundBox}>
                <h1 className={styles.notFoundTitle}>404</h1>
                <p className={styles.notFoundSubtitle}>Página não encontrada</p>
                <button
                    className={`${styles.btn} ${styles.btnSecondary}`}
                    onClick={() => navigate("/")}
                >
                    Voltar
                </button>
            </div>
        </main>
    )
}

export default NotFound

