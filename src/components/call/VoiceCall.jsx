import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import CallHeader from './CallHeader';
import CallControls from './CallControls';
import avatar from '../../assets/avatar_1.png'; // Mock Avatar

export default function VoiceCall() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const name = location.state?.name || "Sarah Chen";

    const [status, setStatus] = useState('Connecting...');
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeakerOn, setIsSpeakerOn] = useState(false);

    // Simulate connection lifecycle
    useEffect(() => {
        const t1 = setTimeout(() => setStatus('Ringing...'), 1500);
        const t2 = setTimeout(() => setStatus('Connected'), 3500);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);

    const handleEndCall = () => {
        setStatus('Ending...');
        setTimeout(() => navigate(-1), 500);
    };

    return (
        <div className="h-screen w-full bg-gradient-to-br from-gray-900 via-[#1a233b] to-[#0f1524] relative overflow-hidden flex flex-col items-center justify-center">

            {/* Header Overlay */}
            <CallHeader name={name} status={status} />

            {/* Pulsing Avatar Effect */}
            <div className="relative flex items-center justify-center">
                {/* Pulse Circles */}
                {status === 'Connected' && (
                    <>
                        <div className="absolute w-64 h-64 rounded-full bg-signal-blue/10 animate-ping opacity-75 duration-[3000ms]"></div>
                        <div className="absolute w-48 h-48 rounded-full bg-signal-blue/20 animate-pulse delay-75"></div>
                    </>
                )}

                {/* Main Avatar */}
                <div className="w-32 h-32 rounded-full border-4 border-white/10 shadow-2xl overflow-hidden z-10 bg-gray-800">
                    <img src={avatar} alt={name} className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="mt-8 text-white/50 text-sm font-medium tracking-wide">
                {status === 'Connected' ? "Signal Secured Voice" : "End-to-End Encrypted"}
            </div>

            {/* Controls Overlay */}
            <CallControls
                isMuted={isMuted}
                toggleMute={() => setIsMuted(!isMuted)}
                isVideoOff={true} // Always off for voice call initially, but user could toggle
                toggleVideo={() => { /* Switch to video call logic could go here */ }}
                onEndCall={handleEndCall}
            />
        </div>
    );
}
