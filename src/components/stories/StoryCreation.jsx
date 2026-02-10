import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Type, Sticker, Send, ChevronDown, Lock } from 'lucide-react';

export default function StoryCreation() {
    const navigate = useNavigate();
    const [privacyMode, setPrivacyMode] = useState('contacts'); // 'everyone', 'contacts', 'custom'
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);

    const handlePost = () => {
        // Simulate posting
        navigate('/');
    };

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            {/* Mock Camera View */}
            <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                <p className="text-white/30 text-xl font-bold">Camera View</p>
            </div>

            {/* Top Controls */}
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start z-10">
                <button onClick={() => navigate(-1)} className="p-2 bg-black/40 rounded-full text-white">
                    <X className="w-6 h-6" />
                </button>

                <div className="flex flex-col gap-4">
                    <button className="p-2 bg-black/40 rounded-full text-white">
                        <Type className="w-6 h-6" />
                    </button>
                    <button className="p-2 bg-black/40 rounded-full text-white">
                        <Sticker className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Footer Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-10 flex items-center justify-between">
                <div className="relative">
                    <button
                        onClick={() => setShowPrivacyModal(!showPrivacyModal)}
                        className="flex items-center gap-1 bg-black/50 px-3 py-1.5 rounded-full text-xs font-semibold text-white/90 border border-white/20"
                    >
                        {privacyMode === 'contacts' ? 'My Contacts' : privacyMode === 'everyone' ? 'Everyone' : 'Custom'}
                        <ChevronDown className="w-3 h-3" />
                    </button>

                    {/* Privacy Modal */}
                    {showPrivacyModal && (
                        <div className="absolute bottom-full left-0 mb-2 w-48 bg-gray-800 rounded-xl overflow-hidden shadow-xl border border-gray-700 animate-fadeIn">
                            <div className="p-2">
                                <p className="text-xs text-gray-400 px-2 py-1 uppercase tracking-wider">Who can see this?</p>

                                {['contacts', 'everyone', 'custom'].map(mode => (
                                    <button
                                        key={mode}
                                        onClick={() => { setPrivacyMode(mode); setShowPrivacyModal(false); }}
                                        className={`w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-gray-700 transition-colors ${privacyMode === mode ? 'text-signal-blue font-bold' : 'text-white'}`}
                                    >
                                        {mode === 'contacts' ? 'My Contacts' : mode === 'everyone' ? 'Everyone' : 'Custom List'}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <button
                    onClick={handlePost}
                    className="bg-signal-blue text-white rounded-full p-4 shadow-lg hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-2 pr-6"
                >
                    <Send className="w-5 h-5" />
                    <span className="font-bold">Share</span>
                </button>
            </div>
        </div>
    );
}
