


import { auth } from "../firebase/FiribaseConfig"
import { signInWithEmailAndPassword } from "firebase/auth";

import { useGlobalContext } from "./useGlobalContext";
import { toast, Toaster } from "sonner";

export const useLogin = () => {
    const { dispatch } = useGlobalContext()
    const LOGIN = (email, password) => {
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                dispatch({ type: 'LOGIN', payload: user })
                toast.success('wellcome back ')
            })
            .catch((error) => {
                const errorCode = error.code; 
                console.log(errorCode);
                const errorMessage = error.message;
                toast.error(errorMessage)
            });
    }


    return { LOGIN }
}