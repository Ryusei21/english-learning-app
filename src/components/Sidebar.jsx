import React, { useState } from 'react';
import TranscriptView from './TranscriptView';
import NotePad from './NotePad';

const Sidebar = ({
    notes,
    setNotes,
    transcript,
    setTranscript,
    getCurrentTime,
    seekTo
}) => {
    const [activeTab, setActiveTab] = useState('notes');

    return (
        <div className="flex flex-col h-full bg-gray-50 border-l border-gray-200">
            <div className="flex border-b border-gray-200 bg-white">
                <button
                    className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'notes'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveTab('notes')}
                >
                    Notes
                </button>
                <button
                    className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'transcript'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveTab('transcript')}
                >
                    Transcript
                </button>
            </div>
            <div className="flex-1 p-4 overflow-hidden">
                {activeTab === 'notes' ? (
                    <NotePad
                        notes={notes}
                        setNotes={setNotes}
                        getCurrentTime={getCurrentTime}
                        seekTo={seekTo}
                    />
                ) : (
                    <TranscriptView
                        transcript={transcript}
                        setTranscript={setTranscript}
                    />
                )}
            </div>
        </div>
    );
};

export default Sidebar;
