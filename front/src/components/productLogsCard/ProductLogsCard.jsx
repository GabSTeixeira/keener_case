import styles from "./ProductLogsCard.module.css"
import { useState } from "react"

const ProductLogCard = ({ productName, logs }) => {
    const [isDropDownOpen, setIsDropDownOpen] = useState(false)

    const toggleDropDown = () => {
        setIsDropDownOpen(prev => !prev)
    }

    const formatDate = (dateInput) => {
        const date = new Date(dateInput)
        return date.toLocaleString("pt-BR", {
            dateStyle: "short",
            timeStyle: "short"
        })
    }

    const formatType = (type) => {
        const types = {
            OUT: "Removido",
            IN: "Adicionado",
            CREATE: "Criado",
            DELETE: "Excluído"
        }

        return types[type] || type
    }

    return (
        <div className={styles.cardContainer}>
            <div className={styles.header}>
                <h2 className={styles.productName}>{productName}</h2>
                <button
                    className={styles.button}
                    onClick={toggleDropDown}
                >
                    {isDropDownOpen ? "Ocultar" : "Exibir"}
                </button>
            </div>

            {isDropDownOpen && (
                <div className={styles.bottom} id={`logs-${productName}`}>
                    {logs.length > 0 ? (
                        <table className={styles.logTable}>
                            <thead>
                                <tr>
                                    <th>Tipo</th>
                                    <th>Quantidade</th>
                                    <th>Estoque Antigo</th>
                                    <th>Estoque Novo</th>
                                    <th>Data</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.map(log => (
                                    <tr key={log.id}>
                                        <td>{formatType(log.type)}</td>
                                        <td>{log.quantity ?? "-"}</td>
                                        <td>{log.old_stock}</td>
                                        <td>{log.new_stock}</td>
                                        <td>{formatDate(log.created_at)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p className={styles.emptyMessage}>Nenhum Registro Disponível.</p>
                    )}
                </div>
            )}
        </div>
    )
}

export default ProductLogCard
