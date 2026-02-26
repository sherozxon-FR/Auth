
import { signOut } from "firebase/auth";
import { auth } from "../firebase/FiribaseConfig";

export const useLogaut = () => {
    const LogautUser = () => {
        signOut(auth).then(() => {
            toast.success("Muvaffaqiyatli chiqildi 👋");
        }).catch((error) => {
            toast.error("Xatolik yuz berdi ❌");
        })


    }

    return { LogautUser }
}