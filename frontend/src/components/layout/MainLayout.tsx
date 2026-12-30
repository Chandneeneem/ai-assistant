// import ChatPage from '../../pages/ChatPage';
// import Sidebar from './Sidebar';
// // import ChatPage from '../../pages/ChatPage';

// function MainLayout() {
//     return (
//         <div className="app-layout">
//             <Sidebar />

//             <main className="main-content">
//                 <ChatPage/>
//             </main>
//         </div>
//     );
// }

// export default MainLayout;

import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

function MainLayout() {
    return (
        <div className="main-layout">
            <Sidebar />

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;