import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import CallHeader from './CallHeader';
import CallControls from './CallControls';
import avatar1 from '../../assets/avatar_1.png'; // Mock Remote Video (profile pic for now)
import avatar_me from '../../assets/avatar_4.png'; // Mock Local Video

export default function VideoCall() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const name = location.state?.name || "Sarah Chen";

    const [status, setStatus] = useState('Connecting...'); // Connecting -> Ringing -> Connected
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);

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
        <div className="h-screen w-full bg-gray-900 relative overflow-hidden flex flex-col">
            {/* Main Video Feed (Remote) */}
            <div className="absolute inset-0 z-0">
                {/* Using an image placeholder for the video feed to keep it simple but visual */}
                <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    alt="Remote Video"
                    className="w-full h-full object-cover opacity-80"
                />
                {/* Overlay to darken slightly for text readbility */}
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Header Overlay */}
            <CallHeader name={name} status={status} />

            {/* Picture in Picture (Self View) */}
            {!isVideoOff && (
                <div className="absolute bottom-32 right-4 w-32 h-48 bg-black rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl z-40">
                    <img
                        src={avatar_me}
                        alt="Me"
                        className="w-full h-full object-cover"
                    />
                </div>
            )}

            {/* Controls Overlay */}
            <CallControls
                isMuted={isMuted}
                toggleMute={() => setIsMuted(!isMuted)}
                isVideoOff={isVideoOff}
                toggleVideo={() => setIsVideoOff(!isVideoOff)}
                onEndCall={handleEndCall}
            />
        </div>
    );
}
