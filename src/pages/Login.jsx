import { useState } from 'react';
import { Link } from 'react-router-dom'; // Link-ni import qilish
import styles from './Login.module.css';

import { useLogin } from '../hooks/useLogin';

function Login() {

    const { LOGIN } = useLogin()

    const [title, setTitle] = useState('')
    const [password, setPassword] = useState('')
    const handleSubmit = (e) => {
        e.preventDefault();

        LOGIN(title, password);

        setPassword('')
        setTitle('')

    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className={styles.title}>Xush kelibsiz!</h2>
                <p className={styles.subtitle}>Davom etish uchun hisobingizga kiring</p>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Email manzil</label>
                        <input
                            type="email"
                            placeholder="example@mail.com"
                            className={styles.input}
                            required
                            onChange={(e) => setTitle(e.target.value)}
                            value={title}
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Parol</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className={styles.input}
                            required
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                        />
                    </div>

                    <button type="submit" className={styles.button}>
                        Kirish
                    </button>
                </form>

                {/* Signup-ga o'tish qismi */}
                <p className={styles.footerText}>
                    Hisobingiz yo'qmi? <Link to="/signup" className={styles.link}>Ro'yxatdan o'ting</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;