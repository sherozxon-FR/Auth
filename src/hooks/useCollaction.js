import { useEffect, useRef, useState } from "react"
// import firebase
import { collection, onSnapshot, query, where } from "firebase/firestore";

// import config
import { db } from '../firebase/FiribaseConfig'

export const useCollaction = (c, _q) => {
    const [data, setData] = useState(null)

    const q = useRef(_q).current
    console.log(1);

    useEffect(() => {

        let ref = collection(db, c)

        if (q) {
            ref = query(collection(db, c), where(...q));
        }
        const unsubscribe = onSnapshot(ref, (querSnapshot) => {
            const item = []
            querSnapshot.forEach((doc) => {
                item.push({ id: doc.id, ...doc.data() });
            })
            setData(item)
        });
        return () => unsubscribe();
    }, [c, q])
    return { data }

}