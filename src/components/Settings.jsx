import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Shield, KeyRound, Eye, MessageSquare, Clock } from 'lucide-react';
import SettingsSection from './SettingsSection';
import SettingsItem from './SettingsItem';

export default function Settings() {
    return (
        <div className="min-h-screen bg-gray-50 pb-10">
            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center gap-3">
                <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-xl font-bold text-gray-900">Privacy & Security</h1>
            </header>

            <div className="py-6">
                <SettingsSection title="Security">
                    <SettingsItem
                        icon={Lock}
                        label="Screen Lock"
                        type="toggle"
                        value={true}
                    />
                    <SettingsItem
                        icon={Shield}
                        label="Incognito Keyboard"
                        type="toggle"
                        value={false}
                    />
                    <SettingsItem
                        icon={KeyRound}
                        label="Advanced Pin Settings"
                        type="nav"
                        isLast={true}
                    />
                </SettingsSection>

                <SettingsSection title="Messaging">
                    <SettingsItem
                        icon={Eye}
                        label="Read Receipts"
                        type="toggle"
                        value={true}
                    />
                    <SettingsItem
                        icon={MessageSquare}
                        label="Typing Indicators"
                        type="toggle"
                        value={true}
                    />
                    <SettingsItem
                        icon={Clock}
                        label="Disappearing Messages Default"
                        type="value"
                        value="Off"
                        isLast={true}
                    />
                </SettingsSection>

                <div className="px-6 text-center mt-12">
                    <p className="text-xs text-gray-400 font-medium">
                        Signal does not store your metadata. Your data is your own.
                    </p>
                </div>
            </div>
        </div>
    );
}
