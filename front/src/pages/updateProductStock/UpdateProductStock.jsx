import styles from "./UpdateProductStock.module.css"
import { useNavigate, useParams } from "react-router-dom"
import { productService } from "../../services/ProductService"
import useApiPrivate from "../../hooks/useApiPrivate"
import { useEffect, useState } from "react"

const UpdateProductStock = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const apiPrivate = useApiPrivate()

    const [product, setProduct] = useState(null)
    const [newStock, setNewStock] = useState("")

    useEffect(() => {
        let isMounted = true

        productService(apiPrivate).get(id)
            .then((res) => {
                if (isMounted) {
                    setProduct(res.data)
                    setNewStock(res.data.stock) // preencher com estoque atual
                }
            })
            .catch(console.error)

        return () => {
            isMounted = false
        }
    }, [apiPrivate, id])

    const onSubmitProductFormHandle = (e) => {
        e.preventDefault()

        if (!product || newStock === "") return

        const currentStock = Number(product.stock)
        const updatedStock = Number(newStock)

        if (currentStock === updatedStock) return

        const operation = currentStock > updatedStock ? "OUT" : "IN"
        const quantity = Math.abs(currentStock - updatedStock)

        productService(apiPrivate).updateStock(id, operation, quantity)
            .then(() => {
                navigate("/products")
            })
            .catch(console.error)
    }

    return (
        <main className={styles.updateProductStockContainer}>
            <div className={styles.updateProductStockBox}>
                <h1 className={styles.updateProductStockTitle}>Alterar Estoque</h1>
                <p className={styles.updateProductStockSubtitle}>Atualize a quantidade disponível do produto</p>

                {product ? (
                    <>
                        <div className={styles.productInfo}>
                            <p><strong>Nome:</strong> {product.name}</p>
                            <p><strong>Estoque atual:</strong> {product.stock}</p>
                            <p><strong>Preço:</strong> R$ {Number(product.price).toFixed(2)}</p>
                        </div>

                        <form className={styles.updateProductStockForm} onSubmit={onSubmitProductFormHandle}>
                            <input
                                type="number"
                                placeholder="Novo estoque"
                                name="stock"
                                value={newStock}
                                onChange={(e) => setNewStock(e.target.value)}
                                required
                            />

                            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                                Atualizar
                            </button>
                            <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={() => navigate("/products")}>
                                Voltar
                            </button>
                        </form>
                    </>
                ) : (
                    <p>Carregando produto...</p>
                )}
            </div>
        </main>
    )
}

export default UpdateProductStock
