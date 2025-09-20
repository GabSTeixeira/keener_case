import styles from "./CreateProduct.module.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import useApiPrivate from "../../hooks/useApiPrivate"
import { productService } from "../../services/ProductService"

const CreateProduct = () => {
    const navigate = useNavigate()
    const apiPrivate = useApiPrivate()
    const [form, setForm] = useState({
        name: "",
        price: "",
        stock: ""
    })

    const handleFormChange = (e) => {
        const { name, value } = e.target

        if (name === "price") {
            const cleanValue = value.replace(/[^\d]/g, "")
            const priceFloat = parseFloat(cleanValue) / 100

            setForm((prev) => ({
                ...prev,
                [name]: isNaN(priceFloat) ? "" : priceFloat.toFixed(2),
            }))
        } else {
            setForm((prev) => ({
                ...prev,
                [name]: value,
            }))
        }
    }

    const onSubmitProductFormHandle = (e) => {
        e.preventDefault()
        const { name, price, stock } = form

        productService(apiPrivate).create(name, Number(price), Number(stock))
            .then(() => {
                navigate("/products")
            })
            .catch(console.error)

        setForm({
            name: "",
            price: "",
            stock: ""
        })
    }

    return (
        <main className={styles.createProductContainer}>
            <div className={styles.createBox}>
                <h1 className={styles.createProductTitle}>Cadastrar Produto</h1>
                <p className={styles.createProductSubtitle}>
                    Preencha os campos abaixo para adicionar um novo produto
                </p>
                <form className={styles.createProductForm} onSubmit={onSubmitProductFormHandle}>
                    <input
                        type="text"
                        placeholder="Nome"
                        name="name"
                        value={form.name}
                        onChange={handleFormChange}
                        autoComplete="off"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Preço"
                        name="price"
                        value={form.price}
                        onChange={handleFormChange}
                        autoComplete="off"
                        required
                    />
                    <input
                        type="number"
                        placeholder="Estoque"
                        name="stock"
                        value={form.stock}
                        onChange={handleFormChange}
                        required
                    />

                    <button
                        type="submit"
                        className={`${styles.btn} ${styles.btnPrimary}`}
                    >
                        Cadastrar
                    </button>
                    <button
                        type="button"
                        className={`${styles.btn} ${styles.btnSecondary}`}
                        onClick={() => navigate("/products")}
                    >
                        Voltar
                    </button>
                </form>
            </div>
        </main>
    )
}

export default CreateProduct
