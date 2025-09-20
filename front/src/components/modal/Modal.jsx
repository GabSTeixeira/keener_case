import styles from "./Modal.module.css"
import ReactDOM from "react-dom"

const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null

    return ReactDOM.createPortal(
        <div className={styles.modalOverlay} onClick={onClose}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                <button className={styles.modalClose} onClick={onClose}>×</button>
                {children}
            </div>
        </div>,
        document.body
    )
}

export default Modal
