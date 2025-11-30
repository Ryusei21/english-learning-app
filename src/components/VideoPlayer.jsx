import React, { useState, useEffect, useRef } from 'react';
import YouTube from 'react-youtube';

const VideoPlayer = ({ videoId, setVideoId, onReady }) => {
    const [inputUrl, setInputUrl] = useState('');

    const opts = {
        height: '100%',
        width: '100%',
        playerVars: {
            autoplay: 0,
        },
    };

    const handleUrlChange = (e) => {
        setInputUrl(e.target.value);
    };

    const loadVideo = () => {
        let id = inputUrl;
        // Simple regex to extract ID from URL
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = inputUrl.match(regExp);
        if (match && match[2].length === 11) {
            id = match[2];
        }
        setVideoId(id);
    };

    const onPlayerReady = (event) => {
        onReady(event.target);
    };

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="flex space-x-2">
                <input
                    type="text"
                    placeholder="Enter YouTube URL or ID"
                    value={inputUrl}
                    onChange={handleUrlChange}
                    className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    onClick={loadVideo}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                    Load
                </button>
            </div>
            <div className="flex-1 bg-black rounded overflow-hidden relative">
                <div className="absolute inset-0">
                    <YouTube
                        videoId={videoId}
                        opts={opts}
                        onReady={onPlayerReady}
                        className="h-full w-full"
                        iframeClassName="h-full w-full"
                    />
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;
