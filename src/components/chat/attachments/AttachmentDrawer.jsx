import React from 'react';
import { Image, FileText, User, MapPin, CreditCard, X } from 'lucide-react';

const ACTIONS = [
    { icon: Image, label: 'Gallery', color: 'bg-purple-500' },
    { icon: FileText, label: 'File', color: 'bg-purple-500' },
    { icon: User, label: 'Contact', color: 'bg-blue-500' },
    { icon: MapPin, label: 'Location', color: 'bg-green-500' },
    { icon: CreditCard, label: 'Payment', color: 'bg-teal-500' },
];

export default function AttachmentDrawer({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="absolute bottom-16 left-2 right-2 bg-white rounded-2xl shadow-2xl z-50 p-6 animate-slideUp">
            <div className="grid grid-cols-4 gap-6">
                {ACTIONS.map((action, index) => (
                    <button key={index} className="flex flex-col items-center gap-2 group">
                        <div className={`${action.color} p-4 rounded-full text-white shadow-lg group-hover:opacity-90 transition-opacity`}>
                            <action.icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">{action.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
