
import { Bot } from 'lucide-react';
import ChatSuggestions from './ChatSuggestions';

function ChatWelcome() {
    return (
        <div className="welcome-section">
            <div className="welcome-icon">
                <Bot size={36} />
            </div>

            <h2>Welcome to Knowledge AI</h2>

            <p>
                Upload your documents and start asking
                questions. I'll help you find answers
                from your knowledge base.
            </p>

            <ChatSuggestions />
        </div>
    );
}

export default ChatWelcome;
