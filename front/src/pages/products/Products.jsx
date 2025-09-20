import styles from "./Products.module.css"
import { useCallback, useEffect, useState, useRef } from "react"
import { useNavigate, useOutletContext } from "react-router-dom"
import ProductCard from "../../components/productCard/ProductCard"
import useApiPrivate from "../../hooks/useApiPrivate"
import { productService } from "../../services/ProductService"

const Products = () => {
    const navigate = useNavigate()
    const apiPrivate = useApiPrivate()
    const [products, setProducts] = useState([])
    const isMounted = useRef(false)
    const search = useOutletContext()

    const getProducts = useCallback(() => {
        productService(apiPrivate).getAll()
            .then(res => {
                if (isMounted.current) {
                    setProducts(res.data)
                }
            })
            .catch(console.error)
    }, [apiPrivate])

    useEffect(() => {
        isMounted.current = true

        getProducts()

        return () => {
            isMounted.current = false
        }
    }, [apiPrivate, getProducts])

    const handleProductDelete = (id) => {
        productService(apiPrivate).delete(id)
            .then(() => {
                getProducts()
            })
            .catch(console.error)
    }


    const filteredProducts = search ?
        products.filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase())
        )
        : products

    return (
        <main className={styles.productsContainer}>
            <div className={styles.headerContainer}>
                <h1 className={styles.productsTitle}>Produtos</h1>
                <button className={styles.createButton} onClick={() => navigate("/product-register")}>
                    +
                </button>
            </div>

            <div className={styles.productList}>
                {filteredProducts.map(prod => (
                    <ProductCard
                        key={prod.id}
                        id={prod.id}
                        name={prod.name}
                        price={prod.price}
                        stock={prod.stock}
                        onDelete={handleProductDelete}
                    />
                ))}
            </div>
        </main>
    )
}

export default Products
