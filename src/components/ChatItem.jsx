import React from 'react';
import { CheckCheck } from 'lucide-react';

export default function ChatItem({ avatar, name, message, time, isUnread }) {
    return (
        <div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 active:bg-gray-100 cursor-pointer transition-colors duration-200">
            <img
                src={avatar}
                alt={name}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0 bg-gray-200"
            />
            <div className="flex-1 min-w-0 border-b border-gray-100 pb-3 -mb-3 h-full flex flex-col justify-center">
                <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className={`text-[16px] leading-tight truncate ${isUnread ? 'font-bold text-gray-900' : 'font-semibold text-gray-900'}`}>
                        {name}
                    </h3>
                    <span className={`text-xs ${isUnread ? 'text-signal-blue font-medium' : 'text-gray-500'}`}>
                        {time}
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <p className={`text-[14px] truncate leading-snug pr-2 ${isUnread ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                        {message}
                    </p>
                    <div className="flex-shrink-0">
                        {/* Using double check for all as requested "double-check delivery icon" */}
                        <CheckCheck className="w-4 h-4 text-signal-blue" />
                    </div>
                </div>
            </div>
        </div>
    );
}
