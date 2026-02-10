import React, { useState } from 'react';
import { Plus, Camera, Mic, Sticker, X } from 'lucide-react'; // Added Sticker, X
import AttachmentDrawer from './chat/attachments/AttachmentDrawer';
import StickerPicker from './chat/attachments/StickerPicker';

export default function ChatInput() {
    const [message, setMessage] = useState('');
    const [activeDrawer, setActiveDrawer] = useState(null); // 'attachment', 'sticker', or null

    const toggleDrawer = (drawer) => {
        if (activeDrawer === drawer) {
            setActiveDrawer(null);
        } else {
            setActiveDrawer(drawer);
        }
    };

    return (
        <>
            <AttachmentDrawer
                isOpen={activeDrawer === 'attachment'}
                onClose={() => setActiveDrawer(null)}
            />

            {/* Input Bar */}
            <div
                className={`fixed left-0 right-0 bg-white px-4 py-3 border-t border-gray-100 flex items-center gap-3 max-w-md mx-auto transition-all duration-300 ease-in-out z-50`}
                style={{ bottom: activeDrawer === 'sticker' ? '18rem' : '0' }}
            >
                <button
                    onClick={() => toggleDrawer('attachment')}
                    className={`p-2 rounded-full transition-colors ${activeDrawer === 'attachment' ? 'bg-gray-200 rotate-45' : 'bg-gray-100 hover:bg-gray-200'} text-gray-600 transition-transform duration-200`}
                >
                    <Plus className="w-6 h-6" />
                </button>

                <div className="flex-1 relative">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onFocus={() => setActiveDrawer(null)} // Close drawers on focus (keyboard opens)
                        placeholder="Signal message"
                        className="w-full bg-gray-100 rounded-full py-3 pl-10 pr-12 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-signal-blue/20 transition-all border border-transparent focus:border-signal-blue/30"
                    />

                    {/* Sticker Toggle inside Input */}
                    <button
                        onClick={() => toggleDrawer('sticker')}
                        className={`absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full transition-colors ${activeDrawer === 'sticker' ? 'text-signal-blue' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <Sticker className="w-5 h-5" />
                    </button>

                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-signal-blue transition-colors">
                        <Camera className="w-5 h-5" />
                    </button>
                </div>

                <button className="p-3 rounded-full bg-signal-blue hover:bg-blue-600 active:scale-95 transition-all text-white shadow-md">
                    <Mic className="w-5 h-5" fill="currentColor" />
                </button>
            </div>

            {/* Sticker Picker Container */}
            <div className={`fixed bottom-0 left-0 right-0 h-72 bg-gray-100 z-40 transition-transform duration-300 ease-in-out ${activeDrawer === 'sticker' ? 'translate-y-0' : 'translate-y-full'}`}>
                <StickerPicker isOpen={activeDrawer === 'sticker'} />
            </div>
        </>
    );
}
