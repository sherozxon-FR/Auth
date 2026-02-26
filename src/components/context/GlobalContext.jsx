
import { createContext, useEffect, useReducer } from "react"

export const GlobalContext = createContext()

import { onAuthStateChanged } from "firebase/auth"
import { auth } from "../../firebase/FiribaseConfig"



const changeState = (state, action) => {
    const { type, payload } = action

    switch (type) {
        case "LOGIN":
            return { ...state, user: payload }

        case "LOGOUT":
            return { ...state, user: null }

        case "AuthReady":
            return { ...state, AuthReady: true }

        default:
            return state
    }
}

export const GlobalContexProveder = ({ children }) => {

    const [state, dispatch] = useReducer(changeState, {
        user: null,
        AuthReady: false
    })

    console.log(state.user);


    // user tekshiruvi
    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            dispatch({ type: "LOGIN", payload: user })
            dispatch({ type: "AuthReady" })

        })
    }, [])
    return <GlobalContext.Provider value={{ ...state, dispatch }}>
        {children}
    </GlobalContext.Provider>

}