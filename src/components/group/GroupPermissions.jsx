import React from 'react';
import { Settings, MessageSquare, UserPlus } from 'lucide-react';
import SettingsItem from '../SettingsItem'; // Reusing from Settings

export default function GroupPermissions() {
    return (
        <div className="bg-white border-y border-gray-100 mb-8">
            <SettingsItem
                icon={Settings}
                label="Edit Group Info"
                type="toggle"
                value={false} // Only admins
                isLast={false}
            />
            <SettingsItem
                icon={MessageSquare}
                label="Send Messages"
                type="toggle"
                value={true}
                isLast={false}
            />
            <SettingsItem
                icon={UserPlus}
                label="Add Members"
                type="toggle"
                value={true}
                isLast={true}
            />
        </div>
    );
}
