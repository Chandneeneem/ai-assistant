
import { Send } from 'lucide-react';

function ChatInput() {
    return (
        <div className="chat-input-wrapper">
            <div className="chat-input">
                <input
                    type="text"
                    placeholder="Ask anything about your documents..."
                />

                <button type="button">
                    <Send size={18} />
                </button>
            </div>

            <small>
                AI can make mistakes. Verify important information.
            </small>
        </div>
    );
}

export default ChatInput;
