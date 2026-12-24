// import { Routes, Route, Navigate } from 'react-router-dom';
// import MainLayout from '@/components/layout/MainLayout';
// import LoginPage from '@/pages/auth/LoginPage';
// import SignupPage from '@/pages/auth/SignupPage';

// function AppRoutes() {
//     return (
//         <Routes>
//             <Route path="/" element={<Navigate to="/login" replace />} />

//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/signup" element={<SignupPage />} />

//             <Route path="/dashboard" element={<MainLayout />} />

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

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<MainLayout />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}

export default AppRoutes;