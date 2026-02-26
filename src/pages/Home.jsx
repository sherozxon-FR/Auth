

// import styles
import styles from './Home.module.css';
// import components
import TodoList from '../components/TodoList.jsx'
import HomeForm from './HomeForm.jsx'
import { useGlobalContext } from '../hooks/useGlobalContext'
// import costum hooks 
import { useCollaction } from '../hooks/useCollaction';

function Home() {
    const { user } = useGlobalContext()
    const { data } = useCollaction('AuthAmaliyoti', ['uid', '==', user?.uid])
    return (
        <div className={styles.wrapper}>
            {/* Chap qism: Ma'lumot kiritish formasi */}
            <HomeForm />    
            {/* O'ng qism: Foydalanuvchilar ro'yxati */}
            {data && <TodoList data={data} />}
        </div>
    );
}

export default Home;