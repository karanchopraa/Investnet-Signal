import React, { useState } from 'react';
import { Smile, Sticker, Gift, Search, Dog, Cat, Zap } from 'lucide-react';

const TABS = [
    { id: 'emoji', icon: Smile, label: 'Emoji' },
    { id: 'gif', icon: Gift, label: 'GIF' },
    { id: 'sticker', icon: Sticker, label: 'Stickers' },
];

const STICKER_PACKS = [
    { id: 1, icon: Cat, name: 'Cats' },
    { id: 2, icon: Dog, name: 'Dogs' },
    { id: 3, icon: Zap, name: 'Robots' },
];

export default function StickerPicker({ isOpen, onClose }) {
    const [activeTab, setActiveTab] = useState('sticker');

    if (!isOpen) return null;

    return (
        <div className="absolute bottom-0 left-0 right-0 h-72 bg-gray-100 shadow-inner z-40 flex flex-col animate-slideUp">

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-2">

                {/* GIF View */}
                {activeTab === 'gif' && (
                    <div className="space-y-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search Giphy..."
                                className="w-full bg-gray-200 pl-9 pr-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-signal-blue/50"
                                autoFocus
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="h-24 bg-gray-300 rounded-lg animate-pulse"></div>
                            <div className="h-32 bg-gray-300 rounded-lg animate-pulse"></div>
                            <div className="h-32 bg-gray-300 rounded-lg animate-pulse"></div>
                            <div className="h-24 bg-gray-300 rounded-lg animate-pulse"></div>
                        </div>
                        <div className="text-center py-2">
                            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Privacy Protected Search</p>
                        </div>
                    </div>
                )}

                {/* Sticker View */}
                {activeTab === 'sticker' && (
                    <div>
                        {/* Pack Header */}
                        <div className="flex gap-4 overflow-x-auto pb-2 mb-2 border-b border-gray-200">
                            {STICKER_PACKS.map(pack => (
                                <button key={pack.id} className="p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50">
                                    <pack.icon className="w-5 h-5 text-gray-600" />
                                </button>
                            ))}
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-4 gap-4 p-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                <div key={i} className="aspect-square bg-white rounded-xl shadow-sm flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
                                    <span className="text-2xl">🎨</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Emoji View (Mock) */}
                {activeTab === 'emoji' && (
                    <div className="grid grid-cols-8 gap-2 p-2 text-2xl">
                        {['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩'].map(e => (
                            <span key={e} className="cursor-pointer hover:scale-110 transition-transform">{e}</span>
                        ))}
                    </div>
                )}

            </div>

            {/* Bottom Tabs */}
            <div className="flex items-center justify-around bg-white py-2 border-t border-gray-200">
                {TABS.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`p-2 rounded-lg transition-colors ${activeTab === tab.id ? 'bg-gray-100 text-signal-blue' : 'text-gray-400'}`}
                    >
                        <tab.icon className="w-6 h-6" />
                    </button>
                ))}
            </div>
        </div>
    );
}
