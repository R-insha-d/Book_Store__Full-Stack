import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './bootstrap.min.css'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextApi from './contextApi/ContextApi.jsx'
import AuthContextApi from './contextApi/AuthContextApi.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="495509485172-ggqccdn5cafef4nv6hn0eed2bl7ar22m.apps.googleusercontent.com">
    <ContextApi>
      <AuthContextApi>
      <App />
      </AuthContextApi>
    </ContextApi>
    </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
