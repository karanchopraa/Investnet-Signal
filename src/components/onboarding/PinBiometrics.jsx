import React, { useState } from 'react';
import { Fingerprint, ScanFace, ArrowRight } from 'lucide-react';

export default function PinBiometrics({ onNext }) {
    const [pin, setPin] = useState('');
    const [biometricsEnabled, setBiometricsEnabled] = useState(false);

    const handlePinChange = (e) => {
        const val = e.target.value;
        if (isNaN(val) || val.length > 4) return;
        setPin(val);
    };

    return (
        <div className="flex flex-col h-full">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Create your PIN</h2>
            <p className="text-gray-500 text-center mb-8 text-sm px-8">
                PINs keep information stored with Signal encrypted so only you can access it.
            </p>

            <div className="flex-1 flex flex-col justify-between max-w-xs mx-auto w-full">
                <div className="flex justify-center mb-8">
                    <input
                        type="password"
                        value={pin}
                        onChange={handlePinChange}
                        className="w-32 text-center text-3xl font-bold tracking-widest border-b-2 border-signal-blue focus:outline-none bg-transparent pb-2"
                        placeholder="••••"
                        autoFocus
                    />
                </div>

                <div className="bg-gray-50 rounded-xl p-4 mb-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg text-signal-blue">
                                <Fingerprint className="w-6 h-6" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-semibold text-gray-900 text-sm">Biometric Unlock</span>
                                <span className="text-xs text-gray-500">Use FaceID or Fingerprint</span>
                            </div>
                        </div>

                        <button
                            onClick={() => setBiometricsEnabled(!biometricsEnabled)}
                            className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${biometricsEnabled ? 'bg-signal-blue' : 'bg-gray-300'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${biometricsEnabled ? 'left-6' : 'left-1'}`} />
                        </button>
                    </div>
                </div>

                <button
                    onClick={onNext}
                    disabled={pin.length < 4}
                    className="w-full bg-signal-blue text-white font-semibold py-3 rounded-full hover:bg-blue-600 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-8"
                >
                    Next <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
