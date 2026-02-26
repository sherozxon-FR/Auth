

import { useContext } from "react";


import { GlobalContext } from "../components/context/GlobalContext";

export const useGlobalContext = () => {
    const Context = useContext(GlobalContext)

    if (!Context) {
        throw new Error(' contextda xatolik bor')
    }


    return Context

  
    
}

