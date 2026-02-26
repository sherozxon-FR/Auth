import styles from '../pages/Home.module.css';

import { useFairStore } from '../hooks/useFairStore';

function TodoList({ data }) {

    const { DeleteDocument } = useFairStore()


    return (
        <main className={styles.card}>
            <h2 className={styles.title}>
                <span>📝</span> Mening Vazifalarim
            </h2>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Vazifa mazmuni</th>
                            <th>Muddat</th>
                            <th>Ustuvorlik</th>
                            <th style={{ textAlign: 'center' }}>Amallar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data && data.length > 0 ? (
                            data.map((doc) => {
                                const { title, time, muhimlilik, id } = doc;
                                console.log(id);
                                
                                
                                

                                // Rangni aniqlash mantiqi
                                const lowerMuhim = muhimlilik?.toLowerCase() || '';
                                const statusClass = lowerMuhim.includes('muhim') ? styles.important :
                                    lowerMuhim.includes('past') ? styles.low :
                                        styles.normal;

                                return (
                                    <tr key={id}>
                                        <td className={styles.taskName}>{title}</td>
                                        <td className={styles.deadlineText}>{time}</td>
                                        <td>
                                            <span className={`${styles.badge} ${statusClass}`}>
                                                {muhimlilik}
                                            </span>
                                        </td>
                                        <td className={styles.actions}>
                                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                                <button className={styles.editBtn}>✏️</button>
                                                <button
                                                    className={styles.deleteBtn}
                                                    onClick={() => DeleteDocument(id)}
                                                >
                                                    🗑️
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '30px' }}>
                                    Hozircha vazifalar yo'q. ✨
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}

export default TodoList;