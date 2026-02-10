import React from 'react';
import { Play } from 'lucide-react'; // Using Play for view-once media mock or similar

export default function MessageBubble({ text, isSender, isViewOnce, timestamp }) {
    if (isViewOnce) {
        return (
            <div className={`flex w-full mb-2 ${isSender ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-center gap-3 p-3 rounded-2xl max-w-[75%] shadow-sm border ${isSender ? 'bg-signal-blue border-transparent' : 'bg-white border-gray-100'}`}>
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm relative overflow-hidden ring-1 ring-white/30">
                        <span className="text-white font-bold text-sm">1</span>
                    </div>
                    <span className={`${isSender ? 'text-white' : 'text-gray-900'} font-medium`}>Photo</span>
                </div>
            </div>
        );
    }

    return (
        <div className={`flex w-full mb-2 ${isSender ? 'justify-end' : 'justify-start'}`}>
            <div
                className={`px-4 py-2 rounded-2xl max-w-[75%] shadow-sm text-[15px] leading-relaxed relative group ${isSender
                        ? 'bg-signal-blue text-white rounded-tr-none'
                        : 'bg-white text-gray-900 border border-gray-100 rounded-tl-none'
                    }`}
            >
                <p>{text}</p>
                <div className={`text-[10px] text-right mt-1 opacity-70 ${isSender ? 'text-blue-100' : 'text-gray-400'}`}>
                    {timestamp}
                </div>
            </div>
        </div>
    );
}
