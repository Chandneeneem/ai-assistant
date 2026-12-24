import ChatPage from '../../pages/ChatPage';
import Sidebar from './Sidebar';
// import ChatPage from '../../pages/ChatPage';

function MainLayout() {
    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <ChatPage/>
            </main>
        </div>
    );
}

export default MainLayout;