import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

export default function CallHeader({ name, status }) {
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        let interval;
        if (status === 'Connected') {
            interval = setInterval(() => {
                setDuration(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [status]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="absolute top-0 left-0 right-0 p-6 pt-12 bg-gradient-to-b from-black/60 to-transparent z-50 flex flex-col items-center text-white">
            <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold tracking-tight shadow-sm">{name}</h1>
                <Lock className="w-4 h-4 text-white/80" strokeWidth={2.5} />
            </div>
            <p className="text-sm font-medium text-white/90 shadow-sm">
                {status === 'Connected' ? formatTime(duration) : status}
            </p>
        </div>
    );
}
