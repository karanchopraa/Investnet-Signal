import React, { useState } from 'react';
import { ShieldCheck, Keyboard, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function IncognitoSetup() {
    const navigate = useNavigate();
    const [incognitoEnabled, setIncognitoEnabled] = useState(false);
    const [isFinishing, setIsFinishing] = useState(false);

    const handleFinish = () => {
        setIsFinishing(true);
        // Simulate final "Securing database" delay
        setTimeout(() => {
            navigate('/');
        }, 2000);
    };

    if (isFinishing) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
                <CheckCircle className="w-16 h-16 text-green-500 mb-6 animate-bounce" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">You are ready!</h2>
                <div className="w-full max-w-xs bg-gray-200 rounded-full h-1.5 mt-4 overflow-hidden">
                    <div className="bg-signal-blue h-1.5 rounded-full animate-progress w-full"></div>
                </div>
                <p className="text-xs text-gray-400 mt-2 font-medium uppercase tracking-wide">
                    Securing your database...
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <Keyboard className="w-10 h-10 text-gray-700" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">Incognito Keyboard</h2>
                <p className="text-gray-500 mb-10 max-w-xs">
                    Request your keyboard to disable personalized learning. This prevents it from recording what you type.
                </p>

                <div className="flex items-center justify-between w-full max-w-xs bg-white border border-gray-100 p-4 rounded-xl shadow-sm mb-12">
                    <span className="font-semibold text-gray-900">Enable Incognito</span>
                    <button
                        onClick={() => setIncognitoEnabled(!incognitoEnabled)}
                        className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${incognitoEnabled ? 'bg-signal-blue' : 'bg-gray-300'}`}
                    >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${incognitoEnabled ? 'left-6' : 'left-1'}`} />
                    </button>
                </div>
            </div>

            <div className="pb-8 px-6">
                <button
                    onClick={handleFinish}
                    className="w-full bg-signal-blue text-white font-semibold py-3 rounded-full hover:bg-blue-600 active:scale-95 transition-all shadow-lg shadow-blue-200"
                >
                    Finish & Start Messaging
                </button>
            </div>
        </div>
    );
}
