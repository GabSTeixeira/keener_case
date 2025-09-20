import styles from "./ProductCard.module.css"
import { useNavigate } from "react-router-dom"

const ProductCard = ({ id, name, price, stock, onDelete }) => {
    const navigate = useNavigate()

    return (
        <div className={styles.cardContainer}>
            <div className={styles.productInfo}>
                <span className={styles.productName}>{name}</span>
                <span className={styles.productPrice}>R$ {price?.replace(".", ",")}</span>
                <span className={styles.productStock}>{stock} unidades</span>
            </div>

            <div className={styles.productActions}>
                <button
                    className={`${styles.button} ${styles.deleteButton}`}
                    onClick={() => onDelete(id)}
                >
                    Excluir
                </button>
                <button
                    className={`${styles.button} ${styles.editButton}`}
                    onClick={() => navigate(`/product/${id}/update-stock`)}
                >
                    Alterar Estoque
                </button>
            </div>
        </div>
    )
}

export default ProductCard
