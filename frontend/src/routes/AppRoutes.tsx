// import { Routes, Route, Navigate } from 'react-router-dom';

// import MainLayout from '@/components/layout/MainLayout';
// import LoginPage from '@/pages/auth/LoginPage';
// import SignupPage from '@/pages/auth/SignupPage';
// import ProtectedRoute from '@/routes/ProtectedRoute';
// import DocumentsPage from '@/pages/document/DocumentPage';

// function AppRoutes() {
//     return (
//         <Routes>
//             <Route path="/" element={<Navigate to="/login" replace />} />

//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/signup" element={<SignupPage />} />

//             <Route element={<ProtectedRoute />}>
//                 <Route path="/dashboard" element={<MainLayout />} />

//                 <Route path="/documents" element={<DocumentsPage />} />
//             </Route>

//             <Route path="*" element={<Navigate to="/login" replace />} />
//         </Routes>
//     );
// }

// export default AppRoutes;

import { Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from '@/components/layout/MainLayout';
import LoginPage from '@/pages/auth/LoginPage';
import SignupPage from '@/pages/auth/SignupPage';
import ProtectedRoute from '@/routes/ProtectedRoute';
import DocumentsPage from '@/pages/document/DocumentPage';
import ChatPage from '@/pages/ChatPage';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route
                        index
                        element={<Navigate to="/chat" replace />}
                    />
                    <Route path="/chat" element={<ChatPage />} />
                    <Route path="/documents" element={<DocumentsPage />} />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}

export default AppRoutes;
