import styles from "./Register.module.css"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { api } from "../../services/Api"
import { userSessionService } from "../../services/UserSession"

const Register = () => {
    const navigate = useNavigate()
    const [passwordError, setPasswordError] = useState("")
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prevState => ({
            ...prevState, [name]: value
        }))
    }

    const onSubmitHandle = (e) => {
        e.preventDefault()
        setPasswordError("")
        const { name, email, password, confirmPassword } = form

        if (password !== confirmPassword) {
            setPasswordError("As senhas não coincidem.")
            return
        }

        userSessionService(api).register(name, email, password)
            .then(res => {
                if (res.status === 204) {
                    navigate("/login")
                }
            })
            .catch(console.error)
    }

    return (
        <main className={`${styles.registerContainer} ${styles.fadeIn}`}>
            <div className={styles.registerBox}>
                <h1 className={styles.registerTitle}>Criar Conta</h1>

                <form className={styles.registerForm} onSubmit={onSubmitHandle}>
                    <input
                        type="text"
                        placeholder="Nome"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="off"
                        required
                    />
                    <input
                        type="email"
                        placeholder="E-mail"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="off"
                        required
                    />
                    <input
                        type="password"
                        className={passwordError ? styles.inputError : ""}
                        placeholder="Senha"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        className={passwordError ? styles.inputError : ""}
                        placeholder="Confirmar Senha"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                    {passwordError && <span className={styles.passwordError}>{passwordError}</span>}

                    <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                        Cadastrar
                    </button>
                    <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={() => navigate("/login")}>
                        Voltar
                    </button>
                </form>
            </div>
        </main>
    )
}

export default Register
