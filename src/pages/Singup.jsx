import  { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Signup.module.css';

import { useSignUp } from '../hooks/useSignup.js';

function Signup() {

    const { SignUpdate } = useSignUp()

    const [title, setTitle] = useState('')
    const [pasword, setPassword] = useState('')
    const [number, setNumber] = useState()
    const [email, setEmail] = useState('')

    const handleSignup = (e) => {
        e.preventDefault();

        // Bu yerda form ma'lumotlarini yig'ib olishingiz mumkin
        SignUpdate(email, pasword, title);;



        console.log("Ro'yxatdan o'tish yuborildi");

        // inputni tozzalash 
        setTitle('')
        setEmail('')
        setNumber('')
        setPassword('')

    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className={styles.title}>Hisob yaratish</h2>
                <p className={styles.subtitle}>Ma'lumotlaringizni kiriting</p>

                <form className={styles.form} onSubmit={handleSignup}>
                    {/* Ism maydoni */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>To'liq ism</label>
                        <input type="text" placeholder="Ali Valiyev" className={styles.input} required onChange={(e) => setTitle(e.target.value)} value={title} />
                    </div>

                    {/* Telefon maydoni */}
                    {/* <div className={styles.inputGroup}>
                        <label className={styles.label}>Telefon raqam</label>
                        <input type="tel" placeholder="+998 90 123 45 67" className={styles.input} required onChange={(e) => setNumber(e.target.value)} value={number} />
                    </div> */}

                    {/* Email maydoni */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Email manzil</label>
                        <input type="email" placeholder="example@mail.com" className={styles.input} required onChange={(e) => setEmail(e.target.value)} value={email} />
                    </div>

                    {/* Parol maydoni */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Parol</label>
                        <input type="password" placeholder="••••••••" className={styles.input} required onChange={(e) => setPassword(e.target.value)} value={pasword} />
                    </div>

                    <button type="submit" className={styles.button}>
                        Ro'yxatdan o'tish
                    </button>
                </form>

                <p className={styles.footerText}>
                    Hisobingiz bormi? <Link to="/login" className={styles.link}>Kirish</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;