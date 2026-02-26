import { collection, addDoc, doc, deleteDoc } from "firebase/firestore";
import { db } from '../firebase/FiribaseConfig.js';
import { toast } from 'sonner';

export const useFairStore = () => {

    const addDocument = (docData) => {

        addDoc(collection(db, "AuthAmaliyoti"), docData)
            .then((doc) => {
                toast.success("Vazifa muvaffaqiyatli saqlandi! ✅");
            })
            .catch((error) => {
                toast.error("Xatolik yuz berdi: Ma'lumot saqlanmadi! ❌");
            });
    }

    const DeleteDocument = (id) => {
        const confirmDelete = window.confirm("Haqiqatan ham ushbu hujjatni o'chirmoqchimisiz?");

        if (confirmDelete) {
            deleteDoc(doc(db, "AuthAmaliyoti", id))
                .then(() => {
                    toast.success("Hujjat muvaffaqiyatli o'chirildi! 🗑️");
                })
                .catch((error) => {
                    toast.error("O'chirishda xatolik yuz berdi! ❌");
                    console.error("Error:", error);
                });
        }
    };




    return { addDocument, DeleteDocument }
}