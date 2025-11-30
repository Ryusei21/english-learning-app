import React, { useState, useEffect, useRef } from 'react';
import VideoPlayer from './components/VideoPlayer';
import Sidebar from './components/Sidebar';

function App() {
  // State initialization with localStorage persistence
  const [videoId, setVideoId] = useState(() => localStorage.getItem('videoId') || '');
  const [notes, setNotes] = useState(() => localStorage.getItem('notes') || '');
  const [transcript, setTranscript] = useState(() => localStorage.getItem('transcript') || '');

  const playerRef = useRef(null);

  // Persistence effects
  useEffect(() => {
    localStorage.setItem('videoId', videoId);
  }, [videoId]);

  useEffect(() => {
    localStorage.setItem('notes', notes);
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('transcript', transcript);
  }, [transcript]);

  const onPlayerReady = (player) => {
    playerRef.current = player;
  };

  const getCurrentTime = () => {
    if (playerRef.current) {
      return playerRef.current.getCurrentTime();
    }
    return null;
  };

  const seekTo = (seconds) => {
    if (playerRef.current) {
      playerRef.current.seekTo(seconds, true);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Main Content Area - Video Player */}
      <div className="w-3/5 h-full p-4 flex flex-col">
        <header className="mb-4">
          <h1 className="text-2xl font-bold text-gray-800">English Learning Studio</h1>
        </header>
        <div className="flex-1 bg-white rounded-lg shadow-lg overflow-hidden p-4">
          <VideoPlayer
            videoId={videoId}
            setVideoId={setVideoId}
            onReady={onPlayerReady}
          />
        </div>
      </div>

      {/* Sidebar - Tools */}
      <div className="w-2/5 h-full bg-white shadow-xl z-10">
        <Sidebar
          notes={notes}
          setNotes={setNotes}
          transcript={transcript}
          setTranscript={setTranscript}
          getCurrentTime={getCurrentTime}
          seekTo={seekTo}
        />
      </div>
    </div>
  );
}

export default App;
