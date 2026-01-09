import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// import { GoogleOAuthProvider } from '@react-oauth/google'
// import { GOOGLE_CLIENT_ID } from './credentials'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        {/* <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}> */}
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <App />
            </QueryClientProvider>
        </Provider>
        {/* </GoogleOAuthProvider> */}
    </React.StrictMode>,
)
