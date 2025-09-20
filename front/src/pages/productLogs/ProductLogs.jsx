import styles from "./ProductLogs.module.css"
import { useCallback, useEffect, useState, useRef } from "react"
import { productLogsService } from "../../services/ProductLogsService"
import useApiPrivate from "../../hooks/useApiPrivate"
import ProductLogCard from "../../components/productLogsCard/ProductLogsCard"
import { useOutletContext } from "react-router-dom"

const ProductLogs = () => {
    const apiPrivate = useApiPrivate()
    const isMounted = useRef(false)
    const [logs, setLogs] = useState([])
    const search = useOutletContext()

    const getProductLogs = useCallback(() => {
        productLogsService(apiPrivate).getAll()
            .then(res => {
                if (isMounted.current) {
                    setLogs(res.data)
                }
            })
            .catch(console.error)
    }, [apiPrivate])

    useEffect(() => {
        isMounted.current = true

        getProductLogs()

        return () => {
            isMounted.current = false
        }
    }, [apiPrivate, getProductLogs])

    const filteredLogs = search ?
        logs.filter(l =>
            l.product_name.toLowerCase().includes(search.toLowerCase())
        )
        : logs

    return (
        <main className={styles.productLogsContainer}>
            <div className={styles.headerContainer}>
                <h1 className={styles.productsTitle}>Registros</h1>
            </div>

            <div className={styles.productLogsList}>
                {filteredLogs.map(prod => (
                    <ProductLogCard
                        key={prod.product_id}
                        productName={prod.product_name}
                        logs={prod.logs}
                    />
                ))}
            </div>
        </main>
    )
}

export default ProductLogs
