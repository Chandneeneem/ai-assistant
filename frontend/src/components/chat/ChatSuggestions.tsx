
import { Sparkles } from 'lucide-react';

function ChatSuggestions() {
    const suggestions = [
        'Summarize my documents',
        'Find important information',
        'Explain a document',
    ];

    return (
        <div className="suggestion-list">
            {suggestions.map((suggestion) => (
                <button key={suggestion} type="button">
                    <Sparkles size={16} />
                    {suggestion}
                </button>
            ))}
        </div>
    );
}

export default ChatSuggestions;
