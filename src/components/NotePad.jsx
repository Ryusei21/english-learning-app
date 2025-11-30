import React from 'react';
import { Clock } from 'lucide-react';

const NotePad = ({ notes, setNotes, getCurrentTime, seekTo }) => {
    const insertTimestamp = () => {
        const time = getCurrentTime();
        if (time === null) return;

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        const formattedTime = `[${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}]`;

        setNotes((prev) => prev + (prev.endsWith(' ') || prev.endsWith('\n') || prev === '' ? '' : ' ') + formattedTime + ' ');
    };

    const handleNoteClick = (e) => {
        // Check if clicked element is part of a timestamp or if the selection is a timestamp
        // Simple approach: check if the cursor is near a timestamp pattern
        // For a textarea, we can't easily get the clicked element like in a contenteditable div.
        // So we'll parse the text around the cursor or just rely on the user clicking a specific UI element if we were using rich text.
        // BUT the requirement says "Make the timestamp clickable".
        // In a standard textarea, text is not clickable elements.
        // We might need to use a contenteditable div or a custom renderer.
        // OR, we can just detect where the user clicked in the textarea (selectionStart) and check if it matches a timestamp pattern.

        // Let's try a simpler approach first: A "Go to Timestamp" button next to the timestamp? No, "Make the timestamp clickable".
        // To make text inside a textarea clickable, we need to handle onClick and calculate cursor position.

        const textarea = e.target;
        const cursorPosition = textarea.selectionStart;
        const text = textarea.value;

        // Search for timestamp pattern [MM:SS] around the cursor
        const regex = /\[(\d{2}):(\d{2})\]/g;
        let match;
        while ((match = regex.exec(text)) !== null) {
            const start = match.index;
            const end = start + match[0].length;
            if (cursorPosition >= start && cursorPosition <= end) {
                const minutes = parseInt(match[1], 10);
                const seconds = parseInt(match[2], 10);
                seekTo(minutes * 60 + seconds);
                return;
            }
        }
    };

    return (
        <div className="flex flex-col h-full relative">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Notes</h2>
                <button
                    onClick={insertTimestamp}
                    className="flex items-center px-3 py-1.5 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm font-medium"
                    title="Insert current video time"
                >
                    <Clock size={16} className="mr-1.5" />
                    Timestamp
                </button>
            </div>
            <textarea
                className="flex-1 w-full p-4 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono text-sm leading-relaxed"
                placeholder="Take notes here... Click 'Timestamp' to mark current time."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                onClick={handleNoteClick}
            />
            <p className="text-xs text-gray-500 mt-2 text-right">
                Click on a timestamp [00:00] to seek video.
            </p>
        </div>
    );
};

export default NotePad;
