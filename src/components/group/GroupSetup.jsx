import React, { useState } from 'react';
import { ArrowLeft, Camera, Check } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function GroupSetup() {
    const navigate = useNavigate();
    const location = useLocation();
    const members = location.state?.members || [];
    const [groupName, setGroupName] = useState('');

    const handleCreate = () => {
        // Navigate to a "new" group - using ID 99 for demo
        navigate('/group/chat/99', {
            state: {
                name: groupName || "New Group",
                isGroup: true,
                members: members
            }
        });
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="text-gray-600 hover:text-gray-900 transition-colors">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">New Group</h1>
                </div>
            </header>

            <div className="flex flex-col items-center px-6 pt-8">
                {/* Camera / Group Image */}
                <div className="relative mb-8 group cursor-pointer">
                    <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden group-hover:bg-gray-300 transition-colors">
                        <Camera className="w-8 h-8 text-gray-500" />
                    </div>
                    <div className="absolute bottom-0 right-0 bg-signal-blue text-white p-2 rounded-full border-2 border-white shadow-sm">
                        <Camera className="w-4 h-4" />
                    </div>
                </div>

                {/* Group Name Input */}
                <div className="w-full max-w-sm mb-8">
                    <input
                        type="text"
                        placeholder="Group Name (Optional)"
                        className="w-full border-b-2 border-gray-200 py-2 px-1 text-lg placeholder-gray-400 focus:outline-none focus:border-signal-blue transition-colors text-center"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        autoFocus
                    />
                </div>

                {/* Members Summary */}
                <div className="w-full max-w-sm bg-gray-50 rounded-xl p-4 mb-8">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Members • {members.length}</p>
                    <div className="flex flex-wrap gap-2">
                        {members.map(m => (
                            <span key={m.id} className="text-sm bg-white border border-gray-200 px-2 py-1 rounded-md text-gray-700">
                                {m.name.split(' ')[0]}
                            </span>
                        ))}
                    </div>
                    {members.length === 0 && (
                        <p className="text-sm text-gray-400 italic">No members selected</p>
                    )}
                </div>

                {/* Create Button */}
                <button
                    onClick={handleCreate}
                    disabled={members.length === 0}
                    className="bg-signal-blue text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-blue-600 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Create <Check className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
