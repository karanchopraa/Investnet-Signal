import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X, Heart, Send, Lock } from 'lucide-react';
import avatar1 from '../../assets/avatar_1.png';

const STORY_DURATION = 5000; // 5 seconds per story segment

export default function StoryViewer() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [progress, setProgress] = useState(0);

    // Auto-advance logic
    useEffect(() => {
        const startTime = Date.now();
        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const p = (elapsed / STORY_DURATION) * 100;
            if (p >= 100) {
                clearInterval(interval);
                navigate(-1); // Close or go to next
            } else {
                setProgress(p);
            }
        }, 50);

        return () => clearInterval(interval);
    }, [navigate]);

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            {/* Background Image (Mock Content) */}
            <img
                src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Story Content"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />

            {/* Progress Bar */}
            <div className="relative z-10 px-2 pt-2 flex gap-1">
                <div className="h-1 bg-white/30 flex-1 rounded-full overflow-hidden">
                    <div className="h-full bg-white transition-all duration-75 ease-linear" style={{ width: `${progress}%` }} />
                </div>
                <div className="h-1 bg-white/30 flex-1 rounded-full" />
            </div>

            {/* Header */}
            <div className="relative z-10 px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src={avatar1} className="w-10 h-10 rounded-full border border-white/20" />
                    <div>
                        <h3 className="text-white font-semibold text-sm">Sarah Chen</h3>
                        <p className="text-white/60 text-xs">10m ago</p>
                    </div>
                </div>
                <button onClick={() => navigate(-1)} className="text-white/80 hover:text-white">
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Spacer */}
            <div className="flex-1"></div>

            {/* Footer / Reply */}
            <div className="relative z-10 px-4 pb-6 flex items-center gap-4">
                <div className="flex-1 bg-black/40 backdrop-blur-md rounded-full border border-white/20 px-4 py-3">
                    <input
                        type="text"
                        placeholder="Reply to Sarah..."
                        className="bg-transparent text-white placeholder-white/60 w-full focus:outline-none text-sm"
                    />
                </div>
                <button className="text-white/80 hover:text-red-500 transition-colors active:scale-95">
                    <Heart className="w-8 h-8" strokeWidth={1.5} />
                </button>
            </div>

            <div className="relative z-10 w-full text-center pb-2">
                <p className="text-[10px] text-white/40 flex items-center justify-center gap-1">
                    <Lock className="w-2 h-2" /> End-to-end encrypted
                </p>
            </div>
        </div>
    );
}
