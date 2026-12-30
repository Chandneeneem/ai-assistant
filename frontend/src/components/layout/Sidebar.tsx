// import {
//     MessageSquare,
//     Files,
//     History,
//     Plus,
//     Bot
// } from 'lucide-react';

// function Sidebar() {
//     return (
//         <aside className="sidebar">
//             <div className="brand">
//                 <Bot size={28} />
//                 <h5>Knowledge AI</h5>
//             </div>

//             <button className="new-chat-btn">
//                 <Plus size={18} />
//                 New Chat
//             </button>

//             <div className="sidebar-menu">
//                 <p className="menu-heading">WORKSPACE</p>

//                 <div className="menu-item active">
//                     <MessageSquare size={18} />
//                     Chat Assistant
//                 </div>

//                 <div className="menu-item">
//                     <Files size={18} />
//                     Documents
//                 </div>

//                 <div className="menu-item">
//                     <History size={18} />
//                     Chat History
//                 </div>
//             </div>
//         </aside>
//     );
// }

// export default Sidebar;

import { NavLink } from 'react-router-dom';
import {
    Bot,
    MessageSquare,
    FileText,
    Settings,
    LogOut,
} from 'lucide-react';

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <Bot size={28} />
                <h5>Knowledge AI</h5>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/chat" className="sidebar-link">
                    <MessageSquare size={18} />
                    Chat
                </NavLink>

                <NavLink to="/documents" className="sidebar-link">
                    <FileText size={18} />
                    Documents
                </NavLink>

                <NavLink to="/settings" className="sidebar-link">
                    <Settings size={18} />
                    Settings
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <button type="button" className="sidebar-link">
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
