import React, { useEffect } from 'react';
import { Shield, Key } from 'lucide-react';

export default function CryptoGen({ onNext }) {
    useEffect(() => {
        // Simulate cryptographic key generation delay
        const timer = setTimeout(() => {
            onNext();
        }, 3000); // 3 seconds "generation" time

        return () => clearTimeout(timer);
    }, [onNext]);

    return (
        <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="relative mb-8">
                {/* Pulsing Shield/Key Animation */}
                <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-75"></div>
                <div className="relative bg-white p-6 rounded-full shadow-lg z-10">
                    <Shield className="w-16 h-16 text-signal-blue" strokeWidth={1.5} />
                    <Key className="w-8 h-8 text-signal-blue absolute bottom-4 right-4 bg-white rounded-full p-1 shadow-sm" />
                </div>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-3">Creating your identity</h2>

            <div className="flex items-center gap-3 mb-2">
                <div className="w-5 h-5 border-2 border-signal-blue border-t-transparent rounded-full animate-spin"></div>
                <span className="text-signal-blue font-medium">Generating keys...</span>
            </div>

            <p className="text-gray-500 text-sm max-w-xs">
                Generating secure end-to-end encryption keys (Signed Pre-keys & One-time Keys).
            </p>
        </div>
    );
}
