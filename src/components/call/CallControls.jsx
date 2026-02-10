import React from 'react';
import { Mic, MicOff, Video, VideoOff, Phone, Volume2, MonitorUp, Hand } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CallControls({ isMuted, toggleMute, isVideoOff, toggleVideo, onEndCall }) {
    return (
        <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-6 z-50">

            {/* Secondary Controls (Raise Hand, Screen Share) */}
            <div className="flex gap-6">
                <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors">
                    <Hand className="w-5 h-5" />
                </button>
                <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors">
                    <MonitorUp className="w-5 h-5" />
                </button>
            </div>

            {/* Main Control Pill */}
            <div className="bg-black/80 backdrop-blur-xl rounded-full px-6 py-4 flex items-center gap-6 shadow-2xl border border-white/10">
                <button className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
                    <Volume2 className="w-6 h-6" />
                </button>

                <button
                    onClick={toggleVideo}
                    className={`p-3 rounded-full transition-colors ${isVideoOff ? 'bg-white text-gray-900' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                    {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                </button>

                <button
                    onClick={toggleMute}
                    className={`p-3 rounded-full transition-colors ${isMuted ? 'bg-white text-gray-900' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                    {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>

                <button
                    onClick={onEndCall}
                    className="p-4 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors shadow-lg active:scale-95 transform"
                >
                    <Phone className="w-8 h-8 rotate-[135deg]" fill="currentColor" />
                </button>
            </div>
        </div>
    );
}
