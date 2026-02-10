import React, { useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

const messages = [
    { id: 1, text: "Hey! Are we still on for lunch tomorrow?", isSender: false, timestamp: "10:42 AM" },
    { id: 2, text: "Yes, definitely! I found this new place that just opened downtown.", isSender: true, timestamp: "10:43 AM" },
    { id: 3, text: "Great! What time works for you?", isSender: false, timestamp: "10:45 AM" },
    { id: 4, isViewOnce: true, isSender: false, timestamp: "10:46 AM" },
    { id: 5, text: "I can do 12:30. Does that work?", isSender: true, timestamp: "10:48 AM" },
    { id: 6, text: "Perfect. See you then!", isSender: false, timestamp: "10:50 AM" },
];

export default function ChatDetail() {
    const { id } = useParams();
    const location = useLocation();

    // Determine if this is a group chat based on location state or ID convention (mock)
    const isGroup = location.state?.isGroup || false;
    const chatName = location.state?.name || "Sarah Chen";

    useEffect(() => {
        window.scrollTo(0, document.body.scrollHeight);
    }, []);

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex flex-col pb-20">
            <ChatHeader
                name={chatName}
                isGroup={isGroup}
                id={id}
            />

            <div className="flex-1 px-4 py-4 overflow-y-auto">
                <div className="flex flex-col gap-1">
                    {messages.map((msg) => (
                        <MessageBubble
                            key={msg.id}
                            text={msg.text}
                            isSender={msg.isSender}
                            isViewOnce={msg.isViewOnce}
                            timestamp={msg.timestamp}
                        />
                    ))}
                    {isGroup && (
                        <div className="flex justify-center my-4">
                            <span className="bg-blue-100 text-signal-blue text-xs font-semibold px-2 py-1 rounded-full border border-blue-200 shadow-sm">
                                You created the group "{chatName}"
                            </span>
                        </div>
                    )}
                </div>
            </div>

            <ChatInput />
        </div>
    );
}
