import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"

import MainLayout from "./layout/MainLayout"
import Login from "./pages/Login"
import Singup from "./pages/Singup"
import Home from "./pages/Home"
import ProtectedRoutes from "./components/ProtectedRoutes"

import { useGlobalContext } from "./hooks/useGlobalContext";

function App() {
  const { user, AuthReady } = useGlobalContext()


  const Router = createBrowserRouter([
    {
      path: '/',
      element:
        (<ProtectedRoutes user={user}  >
          <MainLayout />
        </ProtectedRoutes>
        ),
      children: [
        {
          index: true,
          element: <Home />
        }
        ,

      ]
    }
    , {
      path: 'login',
      element: user ? <Navigate to='/' /> : <Login />
    },
    {
      path: 'signup',
      element: user ? <Navigate to='/' /> : <Singup />
    },

  ])
  return (
    <div>
      {AuthReady && <RouterProvider router={Router} />}
    </div>
  )
}

export default App