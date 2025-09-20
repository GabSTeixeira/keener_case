import styles from "./Login.module.css"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import useAuth from "../../hooks/useAuth"
import { api } from "../../services/Api"
import { userSessionService } from "../../services/UserSession"
import Modal from "../../components/modal/Modal"

const Login = () => {
    const navigate = useNavigate()
    const { setAuth, persist, setPersist } = useAuth()
    const [form, setForm] = useState({
        email: "",
        password: ""
    })
    const [isModalOpen, setIsModalOpen] = useState(false)

    const togglePersist = () => {
        setPersist(prev => !prev)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prevState => ({
            ...prevState,
            [name]: value
        }))
    }

    const onSubmitHandle = (e) => {
        e.preventDefault()

        userSessionService(api).login(form.email, form.password)
            .then(res => {
                if (res.status === 200) {
                    setAuth({
                        isLoggedIn: true,
                        token: res.data.token
                    })
                    navigate('/products')
                }
            })
            .catch(error => {
                console.error(error)
                setIsModalOpen(true)
            })

        setForm(prevState => ({ ...prevState, ["password"]: "" }))
    }

    return (
        <main className={`${styles.loginContainer} ${styles.fadeIn}`}>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className={styles.modalInnerContent}>
                    <div className={styles.iconWrapper}>❌</div>
                    <h2 className={styles.modalTitle}>Erro</h2>
                    <p className={styles.modalMessage}>Ocorreu um erro ao fazer login. Verifique suas credenciais.</p>
                    <button className={styles.modalButton} onClick={() => setIsModalOpen(false)}>OK</button>
                </div>
            </Modal>
            <div className={styles.loginBox}>
                <h1 className={styles.loginTitle}>Entrar</h1>

                <form className={styles.loginForm} onSubmit={onSubmitHandle}>
                    <input
                        type="email"
                        name="email"
                        placeholder="E-mail"
                        onChange={handleChange}
                        value={form.email}
                        autoComplete="off"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Senha"
                        onChange={handleChange}
                        value={form.password}
                        required
                    />
                    <div className={styles.persistContainer}>
                        <label htmlFor="persistLogin" className={styles.persistLabel}>
                            <input
                                id="persistLogin"
                                type="checkbox"
                                name="persistLogin"
                                onChange={togglePersist}
                                checked={persist}
                            />
                            Lembrar login
                        </label>
                    </div>

                    <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>Entrar</button>
                    <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={() => navigate("/register")}>
                        Criar conta
                    </button>
                </form>
            </div>
        </main>
    )
}

export default Login
