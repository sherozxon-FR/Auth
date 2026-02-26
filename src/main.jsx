
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'sonner'
import { GlobalContexProveder } from './components/context/GlobalContext.jsx'
createRoot(document.getElementById('root')).render(
    <>
        <GlobalContexProveder>
            <App />
        </GlobalContexProveder>
        <Toaster position="top-center" richColors />
    </>


)
