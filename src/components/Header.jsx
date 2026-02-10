import React from 'react';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import profileAvatar from '../assets/avatar_1.png';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Chats</h1>
                <Lock className="w-4 h-4 text-[var(--signal-blue)]" strokeWidth={2.5} />
            </div>
            <Link to="/settings" className="rounded-full overflow-hidden w-10 h-10 border border-gray-200">
                <img src={profileAvatar} alt="Profile" className="w-full h-full object-cover" />
            </Link>
        </header>
    );
}
