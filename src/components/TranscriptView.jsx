import React from 'react';

const TranscriptView = ({ transcript, setTranscript }) => {
    return (
        <div className="flex flex-col h-full">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Transcript</h2>
            <textarea
                className="flex-1 w-full p-4 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                placeholder="Paste video transcript here..."
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
            />
        </div>
    );
};

export default TranscriptView;
