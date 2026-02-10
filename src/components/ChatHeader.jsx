import React from 'react';
import { ArrowLeft, Video, Phone, MoreVertical, Clock, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import avatar from '../assets/avatar_1.png';

export default function ChatHeader({ name = "Sarah Chen", isGroup = false, id }) {
    const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
                <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <Link to={isGroup ? `/group/info/${id}` : '#'} state={{ name: name }} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <div className="relative">
                        {!isGroup ? (
                            <img src={avatar} alt={name} className="w-9 h-9 rounded-full object-cover border border-gray-100" />
                        ) : (
                            <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                                <Users className="w-5 h-5" />
                            </div>
                        )}
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900 leading-tight">{name}</h2>
                        <p className="text-xs text-gray-500">{isGroup ? "3 members" : "Online"}</p>
                    </div>
                </Link>
            </div>

            <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center justify-center w-8 h-8">
                    <Clock className="w-4 h-4 text-gray-400" />
                </div>
                <button onClick={() => navigate(`/call/${id}`, { state: { name } })} className="text-gray-600 hover:text-signal-blue transition-colors">
                    <Video className="w-6 h-6" />
                </button>
                <button onClick={() => navigate(`/call/voice/${id}`, { state: { name } })} className="text-gray-600 hover:text-signal-blue transition-colors">
                    <Phone className="w-5 h-5" />
                </button>
                <MoreVertical className="w-5 h-5 hover:text-gray-900 cursor-pointer transition-colors" />
            </div>
        </header>
    );
}
