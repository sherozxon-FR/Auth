import { NavLink, Link } from "react-router-dom";
import styles from "./Navbar.module.css";

import Profile from "../pages/Profile";

import { useContext } from "react";
import { GlobalContext } from "../components/context/GlobalContext";
import { useLogaut } from "../hooks/useSignOut";

function Navbar() {

    const { user } = useContext(GlobalContext)
    const { LogautUser } = useLogaut()




    // NavLink stilini aniqlash uchun yordamchi funksiya
    const getLinkClass = ({ isActive }) =>
        isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;


    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo}>
                AuthPortal
            </Link>

            {user ? (
                <nav className={styles.nav}>
                    <NavLink className={getLinkClass}>
                      Wellcome
                    </NavLink>

                    <NavLink>
                        <img
                            src="https://media.istockphoto.com/id/1337144146/vector/default-avatar-profile-icon-vector.jpg?s=612x612&w=0&k=20&c=BIbFwuv7FxTWvh5S3vB6bkT0Qv8Vn8N5Ffseq84ClGI="
                            alt="avatar"
                            className={styles.avatar}
                        />
                    </NavLink>
                    <button className={styles.logoutBtn} onClick={LogautUser}>
                        Logout
                    </button>
                </nav>
            ) : (
                <nav className={styles.nav}>
                    <NavLink to="/login" className={getLinkClass}>
                        Login
                    </NavLink>

                    <NavLink to="/signup" className={getLinkClass}>
                        Sign Up
                    </NavLink>
                </nav>
            )}



        </header>
    );
}

export default Navbar;