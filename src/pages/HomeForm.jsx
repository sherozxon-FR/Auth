import { useState } from 'react';
import styles from './Home.module.css';
import { toast } from 'sonner';

// Firebase bilan ishlovchi custom hookni chaqiramiz
import { useFairStore } from '../hooks/useFairStore';

import { useGlobalContext } from '../hooks/useGlobalContext';


function HomeForm() {
    // Bazaga ma'lumot qo'shish funksiyasini hook ichidan olamiz
    const { addDocument } = useFairStore()
    const { user } = useGlobalContext()

    // Formadagi inputlar uchun state-lar (holatlar)
    const [title, setTitle] = useState('')      // Vazifa nomi uchun
    const [time, setTime] = useState('')        // Muddat (sana) uchun
    const [muhimlilik, setMuhimlilik] = useState('Oddiy') // Ustuvorlik uchun (boshlang'ich: Oddiy)

    // Forma yuborilganda (Submit tugmasi bosilganda) ishlovchi funksiya
    const HandleSubmit = (e) => {
        e.preventDefault(); // Sahifaning yangilanib ketishini (default behavior) to'xtatadi

        // 1. Validatsiya: Agar inputlar bo'sh bo'lsa, xabar chiqaradi va funksiyani to'xtatadi
        if (!title.trim() || !time.trim()) {
            toast.error('Iltimos, hamma maydonlarni toʻldiring!');
            return;
        }

        // 2. Firebase-ga yuboriladigan yangi hujjat (obyekt) tuzilishi
        addDocument({
            title: title,
            time: time,
            muhimlilik: muhimlilik,
            uid: user.uid
        })

        console.log('ss');




        // 3. Muvaffaqiyatli saqlangandan keyin input maydonlarini tozalash
        setTitle('')
        setTime('')
        setMuhimlilik('Oddiy') // Select-ni ham boshlang'ich holatga qaytaramiz

        // 4. Foydalanuvchiga muvaffaqiyat xabarini ko'rsatish
        // toast.success('Vazifa muvaffaqiyatli qoʻshildi! ✅');
    }

    return (
        <aside className={styles.card}>
            <h2 className={styles.title}>
                <span>📝</span> Yangi vazifa qo'shish
            </h2>

            {/* onSubmit orqali HandleSubmit funksiyasi ulanadi */}
            <form className={styles.form} onSubmit={HandleSubmit} >

                {/* Vazifa nomi inputi */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Vazifa nomi</label>
                    <input
                        className={styles.input}
                        placeholder="Masalan: Kitob o'qish..."
                        type="text"
                        required
                        value={title} // Input qiymati state-dan keladi
                        onChange={(e) => setTitle(e.target.value)} // Yozilgan matnni state-ga yozadi
                    />
                </div>

                {/* Muddat (Date) inputi */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Muddat</label>
                    <input
                        className={styles.input}
                        type="date"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                    />
                </div>

                {/* Ustuvorlik darajasini tanlash (Select) */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Ustuvorlik</label>
                    <select
                        className={styles.input}
                        value={muhimlilik} // Tanlangan qiymat state bilan sinxron
                        onChange={(e) => setMuhimlilik(e.target.value)}
                    >
                        <option value="Oddiy">🟡 Oddiy</option>
                        <option value="Muhim">🔴 Muhim</option>
                        <option value="Past">🟢 Past</option>
                    </select>
                </div>

                {/* Submit tugmasi */}
                <button type="submit" className={styles.submitBtn}>
                    Vazifani qo'shish
                </button>
            </form>
        </aside>
    );
}

export default HomeForm;