// import { Bot, Send, Sparkles } from 'lucide-react';

// function ChatPage() {
//     return (
//         <div className="chat-page">
//             <header className="chat-header">
//                 <div>
//                     <h5>AI Knowledge Assistant</h5>
//                     <span>Ask anything about your documents</span>
//                 </div>
//                 <span className="status">● AI Ready</span>
//             </header>
//             <div className="chat-body">
//                 <div className="welcome-section">
//                     <div className="welcome-icon">
//                         <Bot size={36} />
//                     </div>
//                     <h2>Welcome to Knowledge AI</h2>
//                     <p>
//                         Upload your documents and start asking
//                         questions. I'll help you find answers
//                         from your knowledge base.
//                     </p>
//                     <div className="suggestion-list">
//                         <button>
//                             <Sparkles size={16} />
//                             Summarize my documents
//                         </button>

//                         <button>
//                             <Sparkles size={16} />
//                             Find important information
//                         </button>
//                         <button>
//                             <Sparkles size={16} />
//                             Explain a document
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             <div className="chat-input-wrapper">
//                 <div className="chat-input">
//                     <input
//                         type="text"
//                         placeholder="Ask anything about your documents..."
//                     />

//                     <button>
//                         <Send size={18} />
//                     </button>
//                 </div>
//                 <small>
//                     AI can make mistakes. Verify important information.
//                 </small>
//             </div>
//         </div>
//     );
// }

// export default ChatPage;

import ChatHeader from '@/components/chat/ChatHeader';
import ChatWelcome from '@/components/chat/ChatWelcome';
import ChatInput from '@/components/chat/ChatInput';

function ChatPage() {
    return (
        <div className="chat-page">
            <ChatHeader />

            <div className="chat-body">
                <ChatWelcome />
            </div>

            <ChatInput />
        </div>
    );
}

export default ChatPage;
