import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { BookAuthProvider } from './context/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <BookAuthProvider>
      <App />
    </BookAuthProvider>
  </BrowserRouter>
)

