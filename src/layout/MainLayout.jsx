import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import styles from "./MainLayout.module.css";

function MainLayout() {
    return (
        <div className={styles.container}>
            <Navbar />

            <main className={styles.mainContent}>
                {/* div o'rniga section ishlatsangiz yanada semantik bo'ladi */}
                <section className={styles.fadeEnter}>
                    <Outlet />
                </section>
            </main>

            {/* Footer qo'shmoqchi bo'lsangiz, u shu yerga tushadi */}
        </div>
    );
}

export default MainLayout;