import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Camera, Edit2, Shield, UserPlus, LogOut, Ban } from 'lucide-react';
import GroupLinkSection from './GroupLinkSection';
import GroupPermissions from './GroupPermissions';
import avatar1 from '../../assets/avatar_1.png'; // Mock Admin
import avatar2 from '../../assets/avatar_2.png';

export default function GroupInfo() {
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();
    const [isEditingName, setIsEditingName] = useState(false);
    const [groupName, setGroupName] = useState(location.state?.name || "Weekend Trip");

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center gap-3">
                <button onClick={() => navigate(-1)} className="text-gray-600 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Group Info</h1>
            </header>

            {/* Group Identity */}
            <div className="bg-white px-6 py-8 flex flex-col items-center border-b border-gray-100 mb-6">
                <div className="relative mb-4 group cursor-pointer">
                    <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden group-hover:bg-gray-300 transition-colors">
                        <Camera className="w-8 h-8 text-gray-500" />
                    </div>
                    <div className="absolute bottom-0 right-0 bg-gray-900 text-white p-2 rounded-full border-2 border-white shadow-sm">
                        <Edit2 className="w-3 h-3" />
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-1">
                    {isEditingName ? (
                        <input
                            autoFocus
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            onBlur={() => setIsEditingName(false)}
                            className="text-2xl font-bold text-center border-b-2 border-signal-blue focus:outline-none"
                        />
                    ) : (
                        <h2 className="text-2xl font-bold text-gray-900">{groupName}</h2>
                    )}
                    <button onClick={() => setIsEditingName(true)} className="text-gray-400 hover:text-gray-600">
                        <Edit2 className="w-4 h-4" />
                    </button>
                </div>
                <p className="text-gray-500 text-sm">3 members</p>
            </div>

            {/* Permissions Section */}
            <div className="mb-2">
                <h2 className="text-signal-blue font-bold text-sm uppercase tracking-wider mb-2 px-4">Permissions</h2>
                <div className="px-4 bg-white border-y border-gray-100">
                    <GroupPermissions />
                </div>
            </div>

            {/* Group Link Section */}
            <GroupLinkSection />

            {/* Members Section */}
            <div className="mb-8">
                <div className="flex items-center justify-between px-4 mb-2">
                    <h2 className="text-signal-blue font-bold text-sm uppercase tracking-wider">Members</h2>
                    <button className="text-signal-blue text-sm font-semibold flex items-center gap-1 hover:opacity-80">
                        <UserPlus className="w-4 h-4" /> Add Member
                    </button>
                </div>
                <div className="bg-white border-y border-gray-100">
                    {/* Admin (You/User) */}
                    <div className="flex items-center px-4 py-3 border-b border-gray-100">
                        <img src={avatar1} className="w-10 h-10 rounded-full object-cover mr-3" />
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-gray-900">You</span>
                                <span className="bg-gray-100 text-gray-500 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-gray-200">Admin</span>
                            </div>
                        </div>
                    </div>

                    {/* Other Member */}
                    <div className="flex items-center px-4 py-3 border-b border-gray-100">
                        <img src={avatar2} className="w-10 h-10 rounded-full object-cover mr-3" />
                        <div className="flex-1">
                            <span className="font-semibold text-gray-900">Sarah Chen</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="px-4 flex flex-col gap-3">
                <button className="w-full bg-white text-red-500 font-semibold py-3 rounded-xl border border-gray-200 shadow-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
                    <LogOut className="w-5 h-5" /> Leave Group
                </button>
                <button className="w-full bg-white text-red-500 font-semibold py-3 rounded-xl border border-gray-200 shadow-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
                    <Ban className="w-5 h-5" /> Block Group
                </button>
            </div>
        </div>
    );
}
