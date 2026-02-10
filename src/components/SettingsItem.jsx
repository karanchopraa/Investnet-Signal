import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function SettingsItem({ icon: Icon, label, type, value, isLast }) {
    return (
        <div className={`flex items-center justify-between py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}>
            <div className="flex items-center gap-4">
                <div className="text-gray-500">
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <span className="text-gray-900 font-medium text-[16px]">{label}</span>
            </div>

            <div>
                {type === 'toggle' && (
                    <div className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${value ? 'bg-signal-blue' : 'bg-gray-300'}`}>
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${value ? 'left-6' : 'left-1'}`} />
                    </div>
                )}

                {type === 'nav' && (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                )}

                {type === 'value' && (
                    <span className="text-gray-500 text-sm">{value}</span>
                )}
            </div>
        </div>
    );
}
