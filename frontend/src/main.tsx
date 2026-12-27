import React from 'react';
import ReactDOM from 'react-dom/client';

import 'bootstrap/dist/css/bootstrap.min.css';
import '@/assets/styles/global.css';
import '@/assets/styles/auth.css';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from '@/services/api/queryClient';

import App from './App';

ReactDOM.createRoot(
    document.getElementById('root')!
).render(
    <React.StrictMode>
        {/* <App /> */}
         <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    </React.StrictMode>
);