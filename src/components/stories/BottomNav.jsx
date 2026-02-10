import React from 'react';
import { MessageCircle, CircleDashed } from 'lucide-react';

export default function BottomNav({ activeTab, onTabChange }) {
    return (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 flex justify-around items-center py-3 z-40 pb-6">
            <button
                onClick={() => onTabChange('chats')}
                className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'chats' ? 'text-signal-blue' : 'text-gray-400 hover:text-gray-600'}`}
            >
                <MessageCircle className="w-6 h-6" strokeWidth={activeTab === 'chats' ? 2.5 : 2} />
                <span className="text-[10px] font-medium">Chats</span>
            </button>

            <button
                onClick={() => onTabChange('stories')}
                className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'stories' ? 'text-signal-blue' : 'text-gray-400 hover:text-gray-600'}`}
            >
                <CircleDashed className="w-6 h-6" strokeWidth={activeTab === 'stories' ? 2.5 : 2} />
                <span className="text-[10px] font-medium">Stories</span>
            </button>
        </div>
    );
}
