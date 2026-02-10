import React from 'react';

export default function SettingsSection({ title, children }) {
    return (
        <div className="mb-8">
            <h2 className="text-signal-blue font-bold text-sm uppercase tracking-wider mb-2 px-4">
                {title}
            </h2>
            <div className="bg-white px-4 border-y border-gray-100">
                {children}
            </div>
        </div>
    );
}
